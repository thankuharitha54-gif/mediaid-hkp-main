import { ExternalLink, Hospital, LocateFixed, MapPin, Star, Stethoscope } from "lucide-react";
import { useState } from "react";
import { distanceInKm, getCurrentLocation } from "@/lib/location";

type HospitalOption = { name: string; rating: number; note: string };

const DISTRICT_HOSPITALS: Record<string, HospitalOption[]> = {
  Thiruvananthapuram: [
    {
      name: "Government Medical College, Thiruvananthapuram",
      rating: 4.5,
      note: "Tertiary emergency and specialist care",
    },
    {
      name: "KIMSHEALTH, Thiruvananthapuram",
      rating: 4.4,
      note: "24-hour emergency and multi-specialty care",
    },
  ],
  Kollam: [
    {
      name: "Government Medical College, Parippally",
      rating: 4.2,
      note: "Government referral and emergency care",
    },
    {
      name: "Azeezia Medical College Hospital",
      rating: 4.1,
      note: "Multi-specialty emergency care",
    },
  ],
  Pathanamthitta: [
    {
      name: "General Hospital, Pathanamthitta",
      rating: 4.0,
      note: "District emergency and referral care",
    },
    {
      name: "Pushpagiri Medical College Hospital, Tiruvalla",
      rating: 4.3,
      note: "Multi-specialty specialist care",
    },
  ],
  Alappuzha: [
    {
      name: "Government Medical College, Alappuzha",
      rating: 4.2,
      note: "Tertiary care and emergency services",
    },
    {
      name: "T. D. Medical College Hospital, Alappuzha",
      rating: 4.1,
      note: "Teaching hospital and referral care",
    },
  ],
  Kottayam: [
    {
      name: "Government Medical College, Kottayam",
      rating: 4.4,
      note: "Tertiary emergency and specialist care",
    },
    { name: "Caritas Hospital, Kottayam", rating: 4.3, note: "Multi-specialty emergency care" },
  ],
  Idukki: [
    {
      name: "District Hospital, Painavu",
      rating: 4.0,
      note: "District emergency and referral care",
    },
    {
      name: "Government Medical College, Idukki",
      rating: 4.0,
      note: "Government specialist referral care",
    },
  ],
  Ernakulam: [
    {
      name: "Government Medical College, Ernakulam",
      rating: 4.3,
      note: "Tertiary emergency and specialist care",
    },
    { name: "Amrita Hospital, Kochi", rating: 4.6, note: "Advanced multi-specialty care" },
  ],
  Thrissur: [
    {
      name: "Government Medical College, Thrissur",
      rating: 4.3,
      note: "Tertiary emergency and specialist care",
    },
    {
      name: "Jubilee Mission Medical College Hospital",
      rating: 4.3,
      note: "Multi-specialty emergency care",
    },
  ],
  Palakkad: [
    {
      name: "Government Medical College, Palakkad",
      rating: 4.1,
      note: "Government referral and emergency care",
    },
    { name: "District Hospital, Palakkad", rating: 4.0, note: "District emergency care" },
  ],
  Malappuram: [
    {
      name: "Government Medical College, Manjeri",
      rating: 4.2,
      note: "Tertiary government referral care",
    },
    { name: "MES Medical College Hospital", rating: 4.1, note: "Multi-specialty emergency care" },
  ],
  Kozhikode: [
    {
      name: "Government Medical College, Kozhikode",
      rating: 4.5,
      note: "Tertiary specialist and emergency care",
    },
    {
      name: "Baby Memorial Hospital, Kozhikode",
      rating: 4.4,
      note: "Multi-specialty emergency care",
    },
  ],
  Wayanad: [
    {
      name: "Government Medical College, Mananthavady",
      rating: 4.1,
      note: "Government referral and emergency care",
    },
    {
      name: "DM WIMS Medical College Hospital, Wayanad",
      rating: 4.0,
      note: "Multi-specialty emergency care",
    },
  ],
  Kannur: [
    {
      name: "Government Medical College, Kannur (Pariyaram)",
      rating: 4.3,
      note: "Tertiary specialist and emergency care",
    },
    { name: "Aster MIMS Hospital, Kannur", rating: 4.3, note: "Multi-specialty emergency care" },
  ],
  Kasaragod: [
    {
      name: "General Hospital, Kasaragod",
      rating: 4.0,
      note: "District emergency and referral care",
    },
    {
      name: "KIMS SUNSHINE Hospital, Kasaragod",
      rating: 4.0,
      note: "Multi-specialty emergency care",
    },
  ],
};

const DISTRICT_COORDINATES: Record<string, { latitude: number; longitude: number }> = {
  Thiruvananthapuram: { latitude: 8.5241, longitude: 76.9366 },
  Kollam: { latitude: 8.8932, longitude: 76.6141 },
  Pathanamthitta: { latitude: 9.2648, longitude: 76.787 },
  Alappuzha: { latitude: 9.4981, longitude: 76.3388 },
  Kottayam: { latitude: 9.5916, longitude: 76.5222 },
  Idukki: { latitude: 9.8498, longitude: 76.972 },
  Ernakulam: { latitude: 9.9816, longitude: 76.2999 },
  Thrissur: { latitude: 10.5276, longitude: 76.2144 },
  Palakkad: { latitude: 10.7867, longitude: 76.6548 },
  Malappuram: { latitude: 11.051, longitude: 76.0711 },
  Kozhikode: { latitude: 11.2588, longitude: 75.7804 },
  Wayanad: { latitude: 11.6854, longitude: 76.132 },
  Kannur: { latitude: 11.8745, longitude: 75.3704 },
  Kasaragod: { latitude: 12.4996, longitude: 74.9869 },
};

function specialtyFor(condition: string, animalBite: boolean) {
  if (animalBite)
    return "Ask for immediate anti-rabies vaccination or anti-snake-venom assessment.";
  const speciality: Record<string, string> = {
    dengue: "Ask for fever clinic / internal medicine and platelet monitoring.",
    malaria: "Ask for fever clinic / internal medicine and malaria testing.",
    diabetes: "Ask for endocrinology or diabetology follow-up.",
    hypertension: "Ask for cardiology or internal medicine follow-up.",
    asthma: "Ask for pulmonology or respiratory medicine.",
    tuberculosis: "Ask for a TB clinic / pulmonology and DOTS services.",
  };
  return speciality[condition] ?? "Ask the emergency desk for the appropriate specialist.";
}

function prototypeDoctorAvailability(condition: string, animalBite: boolean, index: number) {
  const specialty = animalBite
    ? "Emergency medicine"
    : ({
        dengue: "Internal medicine",
        malaria: "Internal medicine",
        diabetes: "Diabetology",
        hypertension: "Cardiology",
        asthma: "Pulmonology",
        tuberculosis: "Pulmonology",
      }[condition] ?? "Emergency medicine");
  const prototypeSchedules = [
    { doctor: "Dr. Anaya", time: "Available today, 10:00 AM–3:00 PM" },
    { doctor: "Dr. Rohan", time: "Available today, 2:00 PM–7:00 PM" },
  ];
  return { specialty, ...prototypeSchedules[index % prototypeSchedules.length] };
}

export function HospitalFinder({
  condition,
  conditionLabel,
  animalBite = false,
}: {
  condition: string;
  conditionLabel: string;
  animalBite?: boolean;
}) {
  const districts = Object.keys(DISTRICT_HOSPITALS);
  const [district, setDistrict] = useState(districts[0]);
  const [locationMessage, setLocationMessage] = useState("");
  const hospitals = DISTRICT_HOSPITALS[district];
  const findNearestDistrict = async () => {
    setLocationMessage("Finding the nearest hospital district…");
    try {
      const location = await getCurrentLocation();
      const closestDistrict = districts.reduce((nearestDistrict, name) =>
        distanceInKm(location, DISTRICT_COORDINATES[name]) <
        distanceInKm(location, DISTRICT_COORDINATES[nearestDistrict])
          ? name
          : nearestDistrict,
      );
      setDistrict(closestDistrict);
      const km = Math.round(distanceInKm(location, DISTRICT_COORDINATES[closestDistrict]));
      setLocationMessage(
        `Showing hospitals near ${closestDistrict} (about ${km} km to the district centre).`,
      );
    } catch (error) {
      setLocationMessage(error instanceof Error ? error.message : "Unable to get your location.");
    }
  };

  return (
    <section className="mt-6 rounded-3xl border border-primary/20 bg-primary/5 p-6 shadow-sm">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h2 className="flex items-center gap-2 font-display text-xl font-bold">
            <Hospital className="h-5 w-5 text-primary" /> Hospitals for {conditionLabel}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Choose a Kerala district to see recommended referral hospitals and ratings.
          </p>
        </div>
        <div className="min-w-52">
          <label className="flex flex-col gap-1 text-sm font-medium">
            District
            <select
              value={district}
              onChange={(event) => setDistrict(event.target.value)}
              className="rounded-xl border border-input bg-background px-3 py-2 text-sm shadow-sm outline-none focus:ring-2 focus:ring-ring"
            >
              {districts.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <button
            type="button"
            onClick={findNearestDistrict}
            className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
          >
            <LocateFixed className="h-3.5 w-3.5" /> Use my location
          </button>
        </div>
      </div>

      {locationMessage && (
        <p className="mt-3 rounded-xl bg-background/70 px-3 py-2 text-xs text-muted-foreground">
          {locationMessage}
        </p>
      )}

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {hospitals.map((hospital, index) => {
          const availability = prototypeDoctorAvailability(condition, animalBite, index);
          const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${hospital.name}, ${district}, Kerala`)}`;
          return (
            <article key={hospital.name} className="rounded-2xl border border-border bg-card p-4">
              <div className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <div>
                  <h3 className="font-semibold leading-snug">{hospital.name}</h3>
                  <p className="mt-1 flex items-center gap-1 text-sm font-medium text-amber-600">
                    <Star className="h-4 w-4 fill-current" /> {hospital.rating.toFixed(1)} / 5
                  </p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {hospital.note}. {specialtyFor(condition, animalBite)}
                  </p>
                  <div className="mt-3 rounded-xl bg-secondary/60 p-3 text-xs">
                    <p className="flex items-center gap-1 font-semibold text-foreground">
                      <Stethoscope className="h-3.5 w-3.5 text-primary" /> Prototype doctor
                      availability
                    </p>
                    <p className="mt-1 text-muted-foreground">
                      {availability.doctor} · {availability.specialty}
                    </p>
                    <p className="mt-1 font-medium text-teal">{availability.time}</p>
                  </div>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
                  >
                    <MapPin className="h-4 w-4" /> Get directions{" "}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <p className="mt-4 text-xs text-muted-foreground">
        Ratings are guidance only. Doctor availability is prototype data only; call the hospital to
        confirm real-time availability and emergency capacity.
      </p>
    </section>
  );
}
