import LocationPage from './LocationPage';
import { servicePages } from '../data/content';

const data = servicePages.find((l) => l.id === 'rent-panvel');

/** /rental-broker-panvel.html — flats, rooms and shops for rent across the Panvel node. */
export default function RentPanvelPage() {
  return <LocationPage data={data} />;
}
