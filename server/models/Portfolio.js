const mongoose = require('mongoose');

const skillCategorySchema = new mongoose.Schema(
  {
    category: { type: String, required: true, trim: true },
    icon: { type: String, default: 'code' },
    items: [{ type: String, trim: true }],
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, trim: true },
    category: { type: String, trim: true },
    description: { type: String, required: true, trim: true },
    highlights: [{ type: String, trim: true }],
    techStack: [{ type: String, trim: true }],
    liveUrl: { type: String, trim: true },
    repoUrl: { type: String, trim: true },
    featured: { type: Boolean, default: false },
    year: { type: String, trim: true },
  },
  { _id: false }
);

const educationSchema = new mongoose.Schema(
  {
    degree: { type: String, required: true, trim: true },
    institution: { type: String, required: true, trim: true },
    universityOrBoard: { type: String, trim: true },
    location: { type: String, trim: true },
    period: { type: String, trim: true },
    score: { type: String, trim: true },
  },
  { _id: false }
);

const certificationSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    issuer: { type: String, required: true, trim: true },
    year: { type: String, trim: true },
    focus: { type: String, trim: true },
    issuedDate: { type: String, trim: true },
    credentialId: { type: String, trim: true },
    verifyUrl: { type: String, trim: true },
    fileUrl: { type: String, trim: true },
  },
  { _id: false }
);

const achievementSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    detail: { type: String, trim: true },
  },
  { _id: false }
);

const portfolioSchema = new mongoose.Schema(
  {
    slug: { type: String, required: true, unique: true, default: 'nagesha-h' },
    owner: {
      name: { type: String, required: true, trim: true },
      role: { type: String, required: true, trim: true },
      tagline: { type: String, trim: true },
      location: { type: String, trim: true },
      email: { type: String, trim: true },
      phone: { type: String, trim: true },
      linkedin: { type: String, trim: true },
      github: { type: String, trim: true },
      availability: { type: String, trim: true },
      targetRole: { type: String, trim: true },
    },
    summary: { type: String, required: true, trim: true },
    stats: [
      {
        label: { type: String, trim: true },
        value: { type: String, trim: true },
        detail: { type: String, trim: true },
      },
    ],
    skills: [skillCategorySchema],
    projects: [projectSchema],
    education: [educationSchema],
    achievements: [achievementSchema],
    certifications: [certificationSchema],
    additionalInfo: {
      coreStrengths: [{ type: String, trim: true }],
      languages: [{ type: String, trim: true }],
      areasOfInterest: [{ type: String, trim: true }],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Portfolio', portfolioSchema);
