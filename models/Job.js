import mongoose from 'mongoose';

// 1. Define the sub-schema for individual Q&A items
const qaItemSchema = mongoose.Schema({
  id: { type: Number },
  question: { type: String, required: true },
  answer: { type: String },
  category: { type: String },
  // 🔥 NEW: Add the links array to support URLs, PDFs, and YouTube
  links: [{
    title: { type: String },
    url: { type: String }
  }]
});

// 2. Define the main Job Schema
const jobSchema = mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  company: { type: String, required: true },
  role: { type: String, required: true },
  status: { type: String, default: 'Wishlist' },
  priority: { type: String, default: 'Medium' },
  matchScore: { type: Number, default: 0 },
  workMode: { type: String },
  location: { type: String },
  salary: {
    min: { type: Number },
    max: { type: Number },
    currency: { type: String, default: 'USD' }
  },
  dateApplied: { type: Date },
  deadline: { type: Date },
  url: { type: String },
  logo: { type: String },
  tags: [{ type: String }],
  jobDescription: { type: String },
  notes: { type: String },
  
  interviewFlow: [{
    step: { type: String },
    status: { type: String },
    date: { type: Date }
  }],
  
  documents: {
    resume: { type: String },
    coverLetter: { type: String }
  },
  
  contact: {
    name: { type: String },
    role: { type: String },
    email: { type: String },
    phone: { type: String }
  },
  
  socials: {
    linkedin: { type: String },
    twitter: { type: String },
    website: { type: String }
  },

  // 🔥 UPDATED: Use the qaItemSchema for the prep arrays
  interviewPrep: {
    technical: [qaItemSchema],
    hr: [qaItemSchema],
    behavioral: [qaItemSchema]
  }
}, {
  timestamps: true
});

const Job = mongoose.model('Job', jobSchema);
export default Job;