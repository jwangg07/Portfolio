import { projectImages } from './project-images'

const path = '/projects/optimized/gallery'

function screenshot(file: string, thumbnail: string, imageAlt: string) {
  return { imageSrc: `${path}/${file}`, thumbnailSrc: `${path}/thumbs/${thumbnail}`, imageAlt }
}

export const projectGalleries = {
  mailbuds: [
    { youtubeId: 'Ukp7Kh-O_WE' },
    screenshot('mailbuds-landing.f5e45d2fe3ff.webp', 'mailbuds-landing.16d936ab20be.webp', 'MailBuds landing page for private group newspapers'),
    screenshot('mailbuds-how-it-works.40bdccd63346.webp', 'mailbuds-how-it-works.92fe7e0c08c8.webp', 'How notes become a weekly newspaper delivered by email'),
    screenshot('mailbuds-groups.985906decd8c.webp', 'mailbuds-groups.46a534cdda10.webp', 'Group list and controls for creating or joining a group'),
    { imageSrc: projectImages.mailbuds, imageAlt: 'Friends’ locations on the shared globe' },
    screenshot('mailbuds-newspaper.7fd8c78f5171.webp', 'mailbuds-newspaper.85507f1e2360.webp', 'Weekly newspaper with headlines and photos from friends'),
    screenshot('mailbuds-people.8cd2ee099dfc.webp', 'mailbuds-people.3483eddc34c6.webp', 'Group members, local times and contributions to the next issue'),
    screenshot('mailbuds-schedule.2986cfd22a51.webp', 'mailbuds-schedule.d9d6496a12a5.webp', 'Weekly publication schedule and delivery day'),
    screenshot('mailbuds-note.ae48cb51fc40.webp', 'mailbuds-note.c583318a634f.webp', 'Writing a note and selecting the groups that receive it'),
    screenshot('mailbuds-transcript.c32021ccdb30.webp', 'mailbuds-transcript.d57b25cc817d.webp', 'Reviewing the transcript of a voice update'),
  ],
  oboxle: [
    { youtubeId: 'XUz410EL1nU' },
    screenshot('oboxle-gym.4ed08681ee4e.webp', 'oboxle-gym.27c5a811db70.webp', 'Boxing gym with the sparring ring and training stations'),
    screenshot('oboxle-menu.6ea00376284b.webp', 'oboxle-menu.6dce17622741.webp', 'Gym noticeboard with the game menu'),
    screenshot('oboxle-scanner-station.89827240b1e1.webp', 'oboxle-scanner-station.415e8880fc09.webp', 'Character scanner beside the sparring ring'),
    screenshot('oboxle-character.774f91cd5869.webp', 'oboxle-character.e45409609189.webp', 'Character scanner ready for the webcam'),
    screenshot('oboxle-body-scan.8d990d33276e.webp', 'oboxle-body-scan.4caefb864b13.webp', 'Capturing the boxer from eight angles'),
    screenshot('oboxle-calibration.ecc2572bbd01.webp', 'oboxle-calibration.c075b26c8438.webp', 'Webcam pose tracking during stance calibration'),
    screenshot('oboxle-block.e74e3451e4b8.webp', 'oboxle-block.4db2c23a76c7.webp', 'Blocking with both gloves raised'),
    screenshot('oboxle-jab.f22f641c7caa.webp', 'oboxle-jab.9e42e35f6695.webp', 'Left jab on the training bag'),
    screenshot('oboxle-uppercut.2d3fca1dc6a7.webp', 'oboxle-uppercut.8cd12dc06662.webp', 'Uppercut on the training bag'),
    screenshot('oboxle-hook.f7a977bb24c0.webp', 'oboxle-hook.701d77489b3e.webp', 'Right hook on the training bag'),
    screenshot('oboxle-join.20addefa62f0.webp', 'oboxle-join.ab43cf9e30b8.webp', 'Creating or joining a room to fight a friend'),
    { imageSrc: projectImages.oboxle, imageAlt: 'Left jab in a multiplayer match with live webcam tracking' },
    screenshot('oboxle-right-jab.ff01a22e995a.webp', 'oboxle-right-jab.2c31a1bac288.webp', 'Right jab against another player in the ring'),
  ],
  findr: [
    { youtubeId: 'pdhD_zZPe8Q' },
    { imageSrc: projectImages.findr, imageAlt: 'Featured events and today’s activities at UBC' },
    screenshot('findr-campus.9a00f4859bd9.webp', 'findr-campus.c350973ee23c.webp', 'Upcoming events around campus'),
    screenshot('findr-event.976a5dc67780.webp', 'findr-event.337f04fa0e55.webp', 'Mid-Autumn Festival details, location and original announcement'),
    screenshot('findr-week.5a076451156c.webp', 'findr-week.b1a74300486f.webp', 'Weekly calendar and selected day’s events'),
    screenshot('findr-month.f0be8c466d7e.webp', 'findr-month.de10bbee276c.webp', 'Monthly calendar of campus events'),
    screenshot('findr-clubs.3dfd1317ac70.webp', 'findr-clubs.06d896b3f3b0.webp', 'Searchable directory of UBC clubs'),
  ],
}
