/* ============================================================
   CRAFTED VISIONS — WORKSHOP SCHEDULE (edit this file only)
   ------------------------------------------------------------
   Monthly rotation. Each workshop runs on given days of the
   month, chosen by their position in the month ("nth"):
       days: [{ weekday: 6, nth: [1, 3] }]  = 1st and 3rd Saturday
   weekday: 0 = Sunday, 1 = Monday … 5 = Friday, 6 = Saturday
   dayAfter: 1 moves the session to the following day, e.g. the
   Medina tour runs on the Sunday after the 3rd Saturday.
   A 5th Saturday is left free on purpose.

   IMPORTANT: every date shown here must also exist in the
   "Sessions" tab of the Bookings & CRM Excel file (OneDrive,
   folder 08), with the same workshop name. Otherwise the booking
   automation can't match the reservation.

   To cancel a single date, add it to "except" as "YYYY-MM-DD".
   To add a one-off extra date, add it to "extra" as "YYYY-MM-DD".

   RESERVATION STATUS: filled in automatically from
   data/session-status.json (updated by the booking automation).
   The "booked" map below is only a manual override, e.g.
       booked: { "2027-01-16": 6 }
   A date that reaches maxSpots shows "Fully booked" and the
   reserve button is replaced by a WhatsApp waitlist link.
   ============================================================ */

var CV_BOOKING = {
    /* How far ahead people can reserve, in days. Later dates are
       handled by the "Planning further ahead?" contact links. */
    daysAhead: 30,
    /* Online booking closes this many hours before a session starts.
       Past dates and closed sessions update automatically from the
       visitor's current date & time, nothing to maintain here. */
    bookingCutoffHours: 48,
    /* Spots per session */
    maxSpots: 6,
    /* A session takes place from this many participants */
    minSpots: 3,
    /* Free reservation form (Microsoft Forms). The calendar pre-fills
       the workshop, the date and the language. Payment links are sent
       by email once a group is confirmed, so there is no Stripe link here. */
    formUrl: "https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=Y3AwzcL190mRwAaBuFYWyYDdV-17CW9Mnpy2CUf26wVUMEc3VlM1N1JZQ1c4RkpHQ0dKUzhURjVSVy4u",
    formFields: {
        workshop: "r4cdbe85c5d82461b8af1edd9f95b0d65",
        date: "re8e38526462d42d4956833434d8729ce",
        language: "r6746f6c52e2e4fdf9f00c574dcf9a69e"
    },
    /* Where waitlist / "ask for a different workshop" requests go */
    /* Assembled from parts so the raw number isn't sitting in the source for scrapers */
    whatsapp: ["337", "529", "117", "66"].join(""),
    email: "crafted.visions@outlook.com",

    workshops: [
        {
            id: "ceramics",
            name: "Traditional Ceramics",
            name_fr: "Poterie traditionnelle",
            desc_fr: "Façonnez l'argile comme on le fait ici depuis des siècles, sous la conduite d'un maître céramiste. Un moment lent, tactile et apaisant, et vous emportez la pièce que vous avez créée.",
            facts_fr: [
                "3 heures · atelier de poterie en activité · en français",
                "Petit groupe · 6 participants max",
                "Tout le matériel inclus",
                "Tous niveaux bienvenus"
            ],
            colorClass: "c-ceramics",
            days: [{ weekday: 6, nth: [1, 3] }], /* 1st & 3rd Saturday */
            start: "10:00",
            end: "13:00",
            price: "49 €",
            image: "/images/opt/atelier-poterie.webp",
            desc: "Shape clay the way it has been shaped here for centuries, guided by a master ceramicist. Slow, tactile and grounding, you take home the piece you made.",
            facts: [
                "3 hours · working pottery atelier · in French",
                "Small group · max 6 participants",
                "All materials included",
                "All levels welcome"
            ],
            booked: {},
            except: [],
            extra: []
        },
        {
            id: "bookbinding",
            name: "Bookbinding",
            name_fr: "Reliure",
            desc_fr: "Reliez votre propre livre à la main avec l'un des derniers relieurs traditionnels de Tunis. Pliez, cousez, pressez\u00a0: un métier menacé que vous aidez à faire vivre en l'apprenant.",
            facts_fr: [
                "2 heures · atelier historique dans la médina · en français",
                "Petit groupe · 6 participants max",
                "Tout le matériel inclus",
                "Tous niveaux bienvenus"
            ],
            colorClass: "c-bookbinding",
            days: [{ weekday: 6, nth: [2, 4] }], /* 2nd & 4th Saturday */
            start: "15:00",
            end: "17:00",
            price: "49 €",
            image: "/images/book-binding.webp",
            desc: "Hand-bind your own book with one of the last traditional bookbinders in Tunis. Fold, stitch and press, an endangered craft you help keep alive by learning it.",
            facts: [
                "2 hours · historic atelier in the Medina · in French",
                "Small group · max 6 participants",
                "All materials included",
                "All levels welcome"
            ],
            booked: {},
            except: [],
            extra: []
        },
        {
            id: "calligraphy",
            name: "Arabic Calligraphy",
            name_fr: "Calligraphie arabe",
            desc_fr: "Apprenez les tracés, le rythme et le sens de l'écriture arabe avec un maître calligraphe. Une pratique méditative de précision et de patience, et vous repartez avec votre propre œuvre.",
            facts_fr: [
                "2 heures · atelier à Tunis · en français",
                "Petit groupe · 6 participants max",
                "Tout le matériel inclus",
                "Tous niveaux bienvenus"
            ],
            colorClass: "c-calligraphy",
            days: [{ weekday: 6, nth: [2] }], /* Monthly highlight: 2nd Saturday */
            start: "10:00",
            end: "12:00",
            price: "49 €",
            image: "/images/calligraphy.webp",
            desc: "Learn the strokes, rhythm and meaning of Arabic script with a master calligrapher. A meditative practice of precision and patience, you leave with your own finished piece.",
            facts: [
                "2 hours · atelier in Tunis · in French",
                "Small group · max 6 participants",
                "All materials included",
                "All levels welcome"
            ],
            booked: {},
            except: [],
            extra: []
        },
        {
            id: "mosaic",
            name: "Mosaic",
            name_fr: "Mosaïque",
            desc_fr: "Disposez pierre et céramique, pièce par pièce, selon votre propre motif\u00a0: un art pratiqué en Tunisie depuis l'Antiquité. Vous repartez avec votre mosaïque achevée.",
            facts_fr: [
                "2 heures · atelier de mosaïque à Tunis · en français",
                "Petit groupe · 6 participants max",
                "Tout le matériel inclus",
                "Tous niveaux bienvenus"
            ],
            colorClass: "c-mosaic",
            days: [{ weekday: 6, nth: [4] }], /* Monthly highlight: 4th Saturday */
            start: "10:00",
            end: "12:00",
            price: "49 €",
            image: "/images/opt/mosaic-workshop.jpg",
            desc: "Set stone and ceramic piece by piece into a pattern of your own, an art Tunisia has practiced since antiquity. You leave with your finished mosaic.",
            facts: [
                "2 hours · mosaic atelier in Tunis · in French",
                "Small group · max 6 participants",
                "All materials included",
                "All levels welcome"
            ],
            booked: {},
            except: [],
            extra: []
        },
        {
            id: "ebru",
            name: "Ebru · Paper Marbling",
            name_fr: "Ebru · Marbrure sur papier",
            desc_fr: "Faites flotter la couleur sur l'eau et déposez-la sur le papier\u00a0: l'art fascinant de la marbrure. Chaque feuille est unique, et elle est à vous.",
            facts_fr: [
                "2 heures · atelier de marbrure à Tunis · en français",
                "Petit groupe · 6 participants max",
                "Tout le matériel inclus",
                "Tous niveaux bienvenus"
            ],
            colorClass: "c-ebru",
            days: [{ weekday: 6, nth: [1] }], /* Monthly highlight: 1st Saturday afternoon */
            start: "15:00",
            end: "17:00",
            price: "59 €",
            image: "/images/opt/ebru-marbling.jpg",
            desc: "Float colour on water and lift it onto paper: the mesmerising art of marbling. Every sheet is unrepeatable, and yours to keep.",
            facts: [
                "2 hours · marbling atelier in Tunis · in French",
                "Small group · max 6 participants",
                "All materials included",
                "All levels welcome"
            ],
            booked: {},
            except: [],
            extra: []
        },
        {
            id: "medina-tour",
            name: "Guided Medina Tour",
            name_fr: "Visite guidée de la médina",
            desc_fr: "Explorez la médina à travers les yeux de quelqu'un qui la connaît vraiment\u00a0: recoins cachés, artisanat vivant et histoires hors des sentiers touristiques.",
            facts_fr: [
                "1\u00a0h\u00a030 · visite guidée à pied · en anglais et en français",
                "Petit groupe",
                "Point de rendez-vous communiqué à la réservation"
            ],
            colorClass: "c-medina",
            days: [{ weekday: 6, nth: [3], dayAfter: 1 }], /* Monthly highlight: Sunday after the 3rd Saturday */
            start: "09:00",
            end: "10:30",
            price: "39 €",
            image: "/images/opt/medina-gate.jpg",
            desc: "Explore the Medina through the eyes of someone who truly knows it: hidden corners, living craftsmanship and stories off the tourist trail.",
            facts: [
                "1.5 hours · guided walking tour · English & French",
                "Small group",
                "Meeting point shared on booking"
            ],
            booked: {},
            except: [],
            extra: []
        }
    ]
};
