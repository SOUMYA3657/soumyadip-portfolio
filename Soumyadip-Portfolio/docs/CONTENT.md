# Content guide for Soumyadip

## What the site uses

The site uses your original profile, portrait, [public GitHub profile](https://github.com/SOUMYA3657), project documentation and four hackathon proposals. The Résumé links open the exact ML CV approved by you, including your phone number and grades. Changing the profile does not redact or edit this PDF.

- The main profile says AI & ML Engineering Student and gives 2027 as the expected graduation year. Update your headline, about paragraph, availability, education and résumé summary after graduation. The location is West Bengal, India. Use a different location if your preferred hiring base changes.
- The portrait and email are visible by design. To remove the portrait, remove its entry in Photos **and move the file out of dist/assets** before uploading. For a replacement, put a local WebP, JPEG, PNG or AVIF in dist/assets and supply the relative path. Remove unnecessary embedded photo metadata before sharing. Clear Public email to hide it, then regenerate the release.
- Professional links point to [GitHub](https://github.com/SOUMYA3657) and [LinkedIn](https://www.linkedin.com/in/soumyadip-paria-331072291/). Check the public LinkedIn view when logged out.
- The education timeline uses Aditya University and Belda Gangadhar Academy. You confirmed the CGPA in the supplied CV. Grades remain confined to the PDF.
- The two roles are INFOTACT Solutions and Oasis Infobyte. Certificate names come from your résumé. Add the issuer and public verification link only when you have them. Leave optional links blank otherwise.
- Four proposals appear under Hackathon concepts. CounterMind AI, KalKitna, ShiftHisaab and Daava Abhyas are team concepts. Add a repository, your actual contribution and a demo before presenting one as a built project. The site claims no awards.
- The archive focuses on thirteen portfolio projects. Practice collections remain accessible through your GitHub profile. The IGNITE Belda live page could not be verified during preparation. If the business approves public attribution, add it as a web project with the working demo URL and a short statement of your role.

## Project evidence

These links describe recorded results in the repositories. The portfolio does not run the original workloads.

| Project | Where to check | Important qualification |
| --- | --- | --- |
| [SteadyHarbor](https://github.com/SOUMYA3657/steadyharbor) | [Retrieval examples](https://github.com/SOUMYA3657/steadyharbor/blob/main/docs/benchmark.json) | Small development set with 10 relevant and 3 unrelated prompts. No clinical or general accuracy claim. |
| [AirPoint](https://github.com/SOUMYA3657/AirPoint) | [Testing guide](https://github.com/SOUMYA3657/AirPoint/blob/main/TESTING.md) | Practice and desktop modes differ. A browser visitor does not need camera access. |
| [ShipScale](https://github.com/SOUMYA3657/ShipScale) | [Test report](https://github.com/SOUMYA3657/ShipScale/blob/main/docs/VERIFICATION.md) | Local concurrency run against five units. Payment simulation only. |
| [CropVision-AI](https://github.com/SOUMYA3657/cropvision-ai) | Training pipeline README | A target accuracy is not a measured result. |
| [Tomato AI Gateway](https://github.com/SOUMYA3657/tomato-ai-gateway) | [Windows results](https://github.com/SOUMYA3657/tomato-ai-gateway/blob/main/docs/benchmark-windows.json) | Mock inference and one-host testing. |
| [CampaignPilot AI](https://github.com/SOUMYA3657/CampaignPilot-AI) | Evaluation section | Separate original runs from later replays on synthetic examples. |
| [SavorAI](https://github.com/SOUMYA3657/SavorAI) | Project README and résumé | No customer savings or revenue estimates. |
| [Parallax](https://github.com/SOUMYA3657/PARALLAX) | [Test results](https://github.com/SOUMYA3657/PARALLAX/blob/main/VERIFICATION.md) | Illustrative scene scale. |
| [Orchestra](https://github.com/SOUMYA3657/AI-Driven-Citizen-Grievance-System) | Current README | The repository name mentions grievances. Its README describes a research assistant. Consider renaming it and updating the site link. |

Voice Assistant, Password Generator, BMI Calculator and Chess Game have short archive entries. Review these smaller repositories, remove examples you no longer want to show, and add brief evidence as their documentation improves.

## Editing conventions

- Profile fields in person control the hero, contact section and personal details. Keep the headline short. Use a newline to separate About paragraphs.
- The first three projects feed the cards and editable résumé draft. Fill problem, approach and result for a substantive case study. A blank field hides that subsection. Keep tools short and comma-separated. New categories appear in filters automatically.
- Built-in cover values are harbor, hand and ship. These select the three panels of assets/stories.webp. Supply assets/my-project.webp for a new 2∶1 cover. Leave cover blank for the default code icon.
- The private résumé draft includes the first education entry, all roles, the first three projects and the skill groups. See the README to replace the supplied CV or return to generating the PDF from this draft.
- Older profiles work unchanged. The editor uses the original person.github, person.linkedin and person.portrait fields when possible. Ordered or custom social links use an optional socials list of name and url pairs. Photos with custom descriptions or multiple images use the photos list of path and alt pairs. The corresponding original fields stay present as empty strings when these lists are used. Put the portrait first and describe additional photos.
- About details are optional facts with name and value. Extra résumé sections use resume entries with name and body. Empty lists disappear from the site.
- After edits, run the release helper in README.md. This updates the public metadata and no-script fallback from profile.js and preserves the supplied CV. Check the release for old contact information before uploading it.
