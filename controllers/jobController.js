import Job from '../models/Job.js';

// @desc    Get all jobs for logged in user
// @route   GET /api/jobs
export const getJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ user: req.user._id }).sort({ updatedAt: -1 });
    res.json(jobs);
  } catch (error) {
    res.status(500).json({ message: 'Server Error' });
  }
};

// @desc    Create a job
// @route   POST /api/jobs
export const createJob = async (req, res) => {
  const {
    company, role, status, priority, matchScore, workMode, location,
    salary, dateApplied, deadline, url, logo, tags, jobDescription,
    notes, contact, documents, socials, interviewFlow, interviewPrep
  } = req.body;

  try {
    const job = new Job({
      user: req.user._id,
      company, role, status, priority, matchScore, workMode, location,
      salary, dateApplied, deadline, url, logo, tags, jobDescription,
      notes, contact, documents, socials, interviewFlow, interviewPrep
    });

    const createdJob = await job.save();
    res.status(201).json(createdJob);
  } catch (error) {
    res.status(400).json({ message: 'Invalid job data', error: error.message });
  }
};

// @desc    Update a job (Covers Status updates, Prep Q&A, Edits)
// @route   PUT /api/jobs/:id
export const updateJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (job) {
      // Ensure user owns the job
      if (job.user.toString() !== req.user._id.toString()) {
        return res.status(401).json({ message: 'Not authorized' });
      }

      // Update fields based on request body
      Object.assign(job, req.body);
      
      const updatedJob = await job.save();
      res.json(updatedJob);
    } else {
      res.status(404).json({ message: 'Job not found' });
    }
  } catch (error) {
    res.status(400).json({ message: 'Update failed', error: error.message });
  }
};

// @desc    Delete a job
// @route   DELETE /api/jobs/:id
export const deleteJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id);

    if (job) {
        if (job.user.toString() !== req.user._id.toString()) {
            return res.status(401).json({ message: 'Not authorized' });
        }
        await job.deleteOne();
        res.json({ message: 'Job removed' });
    } else {
        res.status(404).json({ message: 'Job not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};