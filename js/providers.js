/* ==========================================================================
   NearbyPro: providers.js
   --------------------------------------------------------------------------
   FICTIONAL SAMPLE DATA. None of these businesses, suburbs, ratings,
   review counts or prices are real.

   15 providers, at least one per category. services.js renders them into
   cards. The comparison table in services.html shows the same values.

   Fields
     id        unique slug
     name      business name
     category  one of the 10 NearbyPro categories (exact spelling)
     suburb    fictional suburb
     rating    0 to 5, one decimal
     reviews   number of (sample) reviews
     price     "from" price in dollars (a number, so it can be sorted)
     unit      what the price covers, e.g. "hr", "visit"
     reply     typical first-reply time (sample)
     desc      short description
     img       thumbnail in assets/optimized/ (null = show the category icon)
     alt       alt text for the thumbnail
     icon      sprite id used when there is no photo
   ========================================================================== */
(function () {
    "use strict";

    var providers = [
        {
            id: "brightwire-electrical",
            name: "Brightwire Electrical",
            category: "Electrical",
            suburb: "Hillcrest",
            rating: 4.9,
            reviews: 128,
            price: 85,
            unit: "hr",
            reply: "30 min",
            desc: "Licensed electricians for switchboards, lighting and safety checks.",
            img: "assets/optimized/thumb-01.webp",
            alt: "Electrician in a hi-vis shirt using a screwdriver on the breakers inside an outdoor electrical panel",
            icon: "i-electrical"
        },
        {
            id: "volt-co-electrical",
            name: "Volt & Co Electrical",
            category: "Electrical",
            suburb: "Riverside",
            rating: 4.5,
            reviews: 64,
            price: 75,
            unit: "hr",
            reply: "2 hrs",
            desc: "Power points, ceiling fans and smoke alarm installs for renters and owners.",
            img: null,
            alt: "",
            icon: "i-electrical"
        },
        {
            id: "torque-tune-auto",
            name: "Torque & Tune Auto",
            category: "Auto Repair",
            suburb: "Elm Park",
            rating: 4.7,
            reviews: 152,
            price: 120,
            unit: "service",
            reply: "1 hr",
            desc: "Logbook servicing, brakes and diagnostics, with a free courtesy check.",
            img: "assets/optimized/thumb-02.webp",
            alt: "Mechanic in dark overalls leaning into the open engine bay of a car in a bright workshop",
            icon: "i-auto"
        },
        {
            id: "clear-flow-plumbing",
            name: "Clear Flow Plumbing",
            category: "Plumbing",
            suburb: "Riverside",
            rating: 4.8,
            reviews: 96,
            price: 90,
            unit: "visit",
            reply: "15 min",
            desc: "Leaks, blocked drains and hot water, with same-day call-outs.",
            img: "assets/optimized/thumb-03.webp",
            alt: "Plumber's hand tightening white drain pipes under a kitchen sink",
            icon: "i-plumbing"
        },
        {
            id: "pipeline-plumbing",
            name: "PipeLine Plumbing Co",
            category: "Plumbing",
            suburb: "Oakvale",
            rating: 4.4,
            reviews: 41,
            price: 80,
            unit: "visit",
            reply: "3 hrs",
            desc: "Taps, toilets and hot water systems, with upfront fixed quotes.",
            img: null,
            alt: "",
            icon: "i-plumbing"
        },
        {
            id: "tidy-nest-cleaning",
            name: "Tidy Nest Cleaning",
            category: "Cleaning",
            suburb: "Maple Grove",
            rating: 4.9,
            reviews: 187,
            price: 45,
            unit: "hr",
            reply: "20 min",
            desc: "Regular, deep and end-of-lease cleans with eco-friendly products.",
            img: "assets/optimized/thumb-04.webp",
            alt: "Cleaner in yellow gloves mopping the floor of a bright, tidy bedroom",
            icon: "i-cleaning"
        },
        {
            id: "fresh-start-cleaners",
            name: "Fresh Start Cleaners",
            category: "Cleaning",
            suburb: "Harbourview",
            rating: 4.6,
            reviews: 58,
            price: 40,
            unit: "hr",
            reply: "1 hr",
            desc: "Flexible weekly cleans for busy families, including ovens and windows.",
            img: null,
            alt: "",
            icon: "i-cleaning"
        },
        {
            id: "fernleaf-gardens",
            name: "Fernleaf Gardens",
            category: "Gardening",
            suburb: "Oakvale",
            rating: 4.8,
            reviews: 74,
            price: 55,
            unit: "hr",
            reply: "45 min",
            desc: "Pruning, hedging and seasonal garden tidy-ups.",
            img: "assets/optimized/thumb-05.webp",
            alt: "Gardener in work gloves pruning a green conifer shrub with secateurs",
            icon: "i-gardening"
        },
        {
            id: "easy-lift-movers",
            name: "Easy Lift Movers",
            category: "Moving",
            suburb: "Harbourview",
            rating: 4.6,
            reviews: 89,
            price: 110,
            unit: "hr",
            reply: "1 hr",
            desc: "Two-person crews for flats, houses and single bulky items.",
            img: "assets/optimized/thumb-06.webp",
            alt: "Removalists loading a large wooden crate into the back of a moving truck on a city street",
            icon: "i-moving"
        },
        {
            id: "bright-minds-tutoring",
            name: "Bright Minds Tutoring",
            category: "Tutoring",
            suburb: "Hillcrest",
            rating: 4.9,
            reviews: 63,
            price: 50,
            unit: "hr",
            reply: "2 hrs",
            desc: "Primary and high-school maths and English, at home or online.",
            img: "assets/optimized/thumb-07.webp",
            alt: "Father and young son smiling while doing homework together at a table with a laptop",
            icon: "i-tutoring"
        },
        {
            id: "kite-study-coaching",
            name: "Kite Study Coaching",
            category: "Tutoring",
            suburb: "Elm Park",
            rating: 4.7,
            reviews: 35,
            price: 45,
            unit: "hr",
            reply: "4 hrs",
            desc: "Exam prep and study skills for teens, with progress notes for parents.",
            img: null,
            alt: "",
            icon: "i-tutoring"
        },
        {
            id: "fresh-coat-painters",
            name: "Fresh Coat Painters",
            category: "Painting",
            suburb: "Maple Grove",
            rating: 4.7,
            reviews: 52,
            price: 60,
            unit: "hr",
            reply: "1 hr",
            desc: "Interior rooms, fences and touch-ups with low-odour paints.",
            img: null,
            alt: "",
            icon: "i-painting"
        },
        {
            id: "sharp-co-barbers",
            name: "Sharp & Co Barbers",
            category: "Barber",
            suburb: "Maple Grove",
            rating: 4.9,
            reviews: 211,
            price: 35,
            unit: "cut",
            reply: "10 min",
            desc: "Classic cuts, skin fades and hot-towel beard trims.",
            img: "assets/optimized/thumb-08.webp",
            alt: "Barber trimming a reclining client's grey beard with scissors",
            icon: "i-barber"
        },
        {
            id: "topline-roofing",
            name: "Topline Roofing",
            category: "Roofing",
            suburb: "Hillcrest",
            rating: 4.6,
            reviews: 47,
            price: 150,
            unit: "inspection",
            reply: "3 hrs",
            desc: "Roof repairs, re-tiling and gutter replacement with photo reports.",
            img: "assets/optimized/thumb-09.webp",
            alt: "Two roofers laying dark roof tiles on the timber battens of a new house roof",
            icon: "i-roofing"
        },
        {
            id: "summit-roof-frame",
            name: "Summit Roof & Frame",
            category: "Roofing",
            suburb: "Riverside",
            rating: 4.3,
            reviews: 29,
            price: 140,
            unit: "inspection",
            reply: "1 day",
            desc: "New roof frames, restorations and storm-damage repairs.",
            img: "assets/optimized/thumb-10.webp",
            alt: "Builder in a hard hat walking along the top of a timber house frame against a blue sky",
            icon: "i-roofing"
        }
    ];

    /* The 10 categories, in display order (used by the filter select) */
    var categories = [
        "Electrical", "Auto Repair", "Plumbing", "Cleaning", "Gardening",
        "Moving", "Tutoring", "Painting", "Barber", "Roofing"
    ];

    // Expose one read-only namespace for the other scripts
    window.NearbyPro = window.NearbyPro || {};
    window.NearbyPro.providers = Object.freeze(providers);
    window.NearbyPro.categories = Object.freeze(categories);
}());
