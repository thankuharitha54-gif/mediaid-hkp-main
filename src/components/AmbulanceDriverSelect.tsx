import { Ambulance, LocateFixed, Phone } from "lucide-react";
import { useState } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { distanceInKm, getCurrentLocation } from "@/lib/location";

const AMBULANCE_DRIVERS = [
  {
    number: "07947114515",
    hub: "Thiruvananthapuram service area",
    latitude: 8.5241,
    longitude: 76.9366,
  },
  { number: "09035144072", hub: "Kochi service area", latitude: 9.9312, longitude: 76.2673 },
  { number: "07801811993", hub: "Kozhikode service area", latitude: 11.2588, longitude: 75.7804 },
];

export function AmbulanceDriverSelect({ compact = false }: { compact?: boolean }) {
  const [nearest, setNearest] = useState<(typeof AMBULANCE_DRIVERS)[number] | null>(null);
  const [locationMessage, setLocationMessage] = useState("");
  const callDriver = (number: string) => {
    window.location.href = `tel:${number}`;
  };
  const findNearestDriver = async () => {
    setLocationMessage("Finding your nearest available driver…");
    try {
      const location = await getCurrentLocation();
      const closest = AMBULANCE_DRIVERS.reduce((nearestDriver, driver) =>
        distanceInKm(location, driver) < distanceInKm(location, nearestDriver)
          ? driver
          : nearestDriver,
      );
      setNearest(closest);
      setLocationMessage(`Nearest driver: ${closest.number} (${closest.hub}).`);
    } catch (error) {
      setLocationMessage(error instanceof Error ? error.message : "Unable to get your location.");
    }
  };

  return (
    <div className={compact ? "w-full shrink-0 sm:w-64" : "w-full sm:w-64"}>
      <Select onValueChange={callDriver}>
        <SelectTrigger
          aria-label="Choose a nearby ambulance driver to call"
          className="h-auto w-full border-0 bg-emergency px-5 py-3 font-semibold text-emergency-foreground shadow-sm hover:brightness-110 focus:ring-emergency"
        >
          <span className="inline-flex items-center gap-2">
            <Ambulance className="h-4 w-4" />
            <SelectValue placeholder="Call nearby ambulance" />
          </span>
        </SelectTrigger>
        <SelectContent>
          {AMBULANCE_DRIVERS.map((driver, index) => (
            <SelectItem key={driver.number} value={driver.number}>
              <span className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5" /> Driver {index + 1}: {driver.number}
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <button
        type="button"
        onClick={findNearestDriver}
        className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
      >
        <LocateFixed className="h-3.5 w-3.5" /> Use my location
      </button>
      {locationMessage && <p className="mt-1 text-xs text-muted-foreground">{locationMessage}</p>}
      {nearest && (
        <a
          href={`tel:${nearest.number}`}
          className="mt-2 inline-flex text-xs font-semibold text-emergency hover:underline"
        >
          Call nearest driver: {nearest.number}
        </a>
      )}
    </div>
  );
}
