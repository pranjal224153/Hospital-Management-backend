const mongoose = require('mongoose');

const patientSchema = new mongoose.Schema(
{
  patientId: {
    type: String,
    unique: true,
    required: true
  },

  fullName: {
    type: String,
    required: true
  },

  email: {
    type: String,
    required: true,
    unique: true
  },

  phoneNumber: {
    type: String,
    required: true
  },

  age: {
    type: Number,
    required: true,
    min: 0
  },

  gender: {
    type: String,
    required: true,
    enum: ['Male', 'Female', 'Other']
  },

  disease: {
    type: String,
    required: true
  },

  doctorAssigned: {
    type: String,
    required: true
  },

  admissionDate: {
    type: Date,
    required: true,
    default: Date.now
  },

  roomNumber: {
    type: String,
    required: true
  },

  patientType: {
    type: String,
    required: true,
    enum: ['Inpatient', 'Outpatient']
  },

  status: {
    type: String,
    enum: ['Admitted', 'Discharged'],
    default: 'Admitted'
  }

},
{
  timestamps: true
}
);

// Auto generate patientId if not provided
patientSchema.pre('save', async function () {

  if (!this.patientId) {
    const count = await mongoose.model('Patient').countDocuments();
    this.patientId = `P${String(count + 1).padStart(4, '0')}`;
  }

});

module.exports = mongoose.model('Patient', patientSchema);