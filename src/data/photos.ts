import assemblyQueue from '../assets/photos/assembly-queue.jpg';
import girlsByVan from '../assets/photos/girls-by-van.jpg';
import boySmiling from '../assets/photos/boy-smiling.jpg';
import primaryGroup from '../assets/photos/primary-group.jpg';
import cheering1 from '../assets/photos/learners-cheering-1.jpg';
import cheering2 from '../assets/photos/learners-cheering-2.jpg';
import cheering3 from '../assets/photos/learners-cheering-3.jpg';
import nurseryGroup from '../assets/photos/nursery-group.jpg';
import nurseryPair1 from '../assets/photos/nursery-pair-1.jpg';
import nurseryPair2 from '../assets/photos/nursery-pair-2.jpg';
import nurseryCourtyard from '../assets/photos/nursery-courtyard.jpg';
import studentsOutdoors from '../assets/photos/students-outdoors.jpg';
import schoolBuildingWide from '../assets/photos/school-building-wide.jpg';
import schoolBuildingDriveway from '../assets/photos/school-building-driveway.jpg';

export type Photo = {
  src: ImageMetadata;
  alt: string;
  caption: string;
  /** Wide photos sit better in landscape slots; portrait ones in tall slots. */
  orientation: 'landscape' | 'portrait';
};

export const photos = {
  assemblyQueue: {
    src: assemblyQueue,
    alt: 'Learners in white shirts and red ties lined up in the compound while a member of staff speaks to them.',
    caption: 'Morning assembly',
    orientation: 'landscape',
  },
  girlsByVan: {
    src: girlsByVan,
    alt: 'Two learners in school uniform smiling beside the school van.',
    caption: 'Waiting for the van',
    orientation: 'landscape',
  },
  boySmiling: {
    src: boySmiling,
    alt: 'A young learner in a white shirt and red tie smiling at the camera during break.',
    caption: 'Break time',
    orientation: 'landscape',
  },
  primaryGroup: {
    src: primaryGroup,
    alt: 'A group of primary learners in uniform standing together at the school monument.',
    caption: 'Primary section',
    orientation: 'landscape',
  },
  cheering1: {
    src: cheering1,
    alt: 'Learners in uniform with their hands raised, cheering on the school field in the evening.',
    caption: 'End of the day',
    orientation: 'landscape',
  },
  cheering2: {
    src: cheering2,
    alt: 'A group of girls in red tartan skirts laughing together on the field.',
    caption: 'On the field',
    orientation: 'landscape',
  },
  cheering3: {
    src: cheering3,
    alt: 'Learners cheering with their arms up in front of the school buildings.',
    caption: 'Games afternoon',
    orientation: 'landscape',
  },
  nurseryGroup: {
    src: nurseryGroup,
    alt: 'Nursery learners in navy tracksuits posing together on the grass.',
    caption: 'Nursery section',
    orientation: 'landscape',
  },
  nurseryPair1: {
    src: nurseryPair1,
    alt: 'Two nursery learners in navy tracksuits standing on the grass.',
    caption: 'Our youngest learners',
    orientation: 'portrait',
  },
  nurseryPair2: {
    src: nurseryPair2,
    alt: 'Two nursery learners in navy tracksuits, one raising a hand to the camera.',
    caption: 'Nursery, at play',
    orientation: 'portrait',
  },
  nurseryCourtyard: {
    src: nurseryCourtyard,
    alt: 'Four nursery learners in uniform beside the school courtyard.',
    caption: 'The courtyard',
    orientation: 'portrait',
  },
  studentsOutdoors: {
    src: studentsOutdoors,
    alt: 'Three learners outdoors with books and a drink, wearing face masks.',
    caption: 'Between lessons',
    orientation: 'landscape',
  },
  schoolBuildingWide: {
    src: schoolBuildingWide,
    alt: 'The orange classroom block with palm trees and a wide brick-paved courtyard at Golden Destiny school.',
    caption: 'The school compound',
    orientation: 'landscape',
  },
  schoolBuildingDriveway: {
    src: schoolBuildingDriveway,
    alt: 'The orange classroom block seen across the paved drive, with palms and flowering shrubs in front.',
    caption: 'The school buildings',
    orientation: 'landscape',
  },
} satisfies Record<string, Photo>;

export const gallery: Photo[] = [
  photos.schoolBuildingWide,
  photos.assemblyQueue,
  photos.nurseryGroup,
  photos.cheering1,
  photos.primaryGroup,
  photos.schoolBuildingDriveway,
  photos.nurseryPair1,
  photos.girlsByVan,
  photos.cheering2,
  photos.boySmiling,
  photos.nurseryCourtyard,
  photos.studentsOutdoors,
  photos.cheering3,
  photos.nurseryPair2,
];
