const mongoose = require('mongoose');

const carrierSchema = new mongoose.Schema({
  LOCATIONS_INPUT: String,
  CRANE__INPUT: String,
  CONTAINER: String,
  FULL_LOADS: String,
  General_freight: String,
  CARRIER: String,
  PHONE: String,
  CONTACT: String,
  NOTES: String,
  "LOCATIONS/INPUT": String,
  "CRANE /INPUT": String,
  "FULL LOADS": String,
  "General freight": String
}, { collection: 'TransportMaster', timestamps: true });

module.exports = mongoose.model('Carrier', carrierSchema);
