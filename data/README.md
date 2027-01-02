# Site content

Edit copy here; components only handle layout and behaviour.

| File | Content |
| --- | --- |
| `Launch.ts` | Launch date and hero copy |
| `InfinityJourney.ts` | Five element chapters, amenity titles and images, 3D camera path |
| `ProjectOverview.ts` | Project facts |
| `ProjectLocation.ts` | Site coordinates, location copy, nearby places |
| `Footer.ts` | Footer copy |
| `Links.ts` | Social and legal links |
| `Forms.ts` | Early access steps and default country code |
| `Legal.ts` | Privacy Policy and Terms of Service |
| `Pages.ts` | 404 and error pages |

Change `launchDate` in `Content/Launch.ts` to update the countdown. Keep the ISO 8601 offset (`+05:30`).

To replace an amenity banner, add the image under `public/assets/amenities/`, point `image` at it, and set `alt`.
