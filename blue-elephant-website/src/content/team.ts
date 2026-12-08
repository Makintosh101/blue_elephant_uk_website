/* What the website holds for a person that the App's team API does not send: the one-line description,
   and a portrait with its video clip (brand/guidelines/01-foundations.md > Staff portraits).
   One entry per person, under their full name exactly as the API sends it:

     'First name Surname': { line: 'Plans the video system for your show and runs it on the day.', photo: '/media/team/first-name-surname.webp', video: '/media/team/first-name-surname.mp4' },

   Every part is optional. Names, job titles, departments and who appears at all come from the API, never from here:
   an entry for someone who is not in the API's response is ignored. */
import type { TeamExtras } from '@/lib/team';

export const teamExtras: TeamExtras = {
  'William Kemp': { photo: '/media/team/will.webp', video: '/media/team/will.mp4' },
  'Jason Hartnoll': { photo: '/media/team/jason.webp', video: '/media/team/jason.mp4' },
  'Gareth Dean': { photo: '/media/team/gareth.webp', video: '/media/team/gareth.mp4' },
};
