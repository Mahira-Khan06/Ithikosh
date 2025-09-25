import mongoose from "mongoose";

const SpotSchema = new mongoose.Schema({
    name: { type: String, required: true },
    lat: { type: Number, required: true },
    lng: { type: Number, required: true },
    description: {
        en: { type: String, default: "" },
        hi: { type: String, default: "" }
    }
});

const TicketPriceSchema = new mongoose.Schema({
    domestic: { type: String, default: "" },
    foreigner: { type: String, default: "" },
    children: { type: String, default: "" }
}, { _id: false });

const FilterSchema = new mongoose.Schema({
    // Existing fields
    festivals: [String],
    rituals: [String],
    timings: {
        open: String,
        close: String
    },
    culturalSignificance: String,
    historicalSignificance: String,
    specialFacts: [String],
    era: String,
    builtBy: String,
    architectureStyle: String,
    descriptionDetail: String,

    // New Monument-specific fields
    ticketPrice: TicketPriceSchema,
    visitingHours: String
});

const OpeningHoursSchema = new mongoose.Schema({
    summer: String,
    winter: String
}, { _id: false });

const HowToReachSchema = new mongoose.Schema({
    railway: String,
    airport: String,
    road: String
}, { _id: false });

const MuseumExtrasSchema = new mongoose.Schema({
    history: String,
    openingHours: OpeningHoursSchema,
    entryFees: String,
    nearbyRestaurants: [String],
    nearbyHotels: [String],
    howToReach: HowToReachSchema,
    tips: [String]
}, { _id: false });
const MonumentSchema = new mongoose.Schema({
    siteId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    category: { type: String, enum: ["temple", "monument", "museum", "fort"], required: true },
    description: String,
    era: String,
    builtBy: String,
    architectureStyle: String,

    location: {
        state: String,
        city: String,
        address: String,
        coordinates: { lat: Number, lng: Number },
    },
    imageUrl: String,
    model3DUrl: String,
    filters: FilterSchema,
    spots: [SpotSchema],
    museumExtras: MuseumExtrasSchema, 
    createdAt: { type: Date, default: Date.now },
});


export default mongoose.model("Monument", MonumentSchema, "monuments");
