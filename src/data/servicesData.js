// Shared services data for the entire application
export const serviceCategories = [
    {
        category: "Men's Services",
        services: [
            { name: 'Haircut With Hairwash', duration: '30 min', price: '₹150' },
            { name: 'Beard Styling', duration: '20 min', price: '₹70' },
            { name: 'Gun Stud', duration: '60 min', price: '₹150' },
            { name: 'Oil Massage', duration: '30 min', price: '₹100' },
            { name: 'Hair colour with BLender', duration: '60 min', price: '₹400' },
            { name: 'Hair colour without BLender', duration: '60 min', price: '₹200' },
            { name: 'Hair Colour Hilights', duration: '60 min', price: '₹600' },
            { name: 'Gel Hair Colour', duration: '60 min', price: '₹150' },
            { name: 'Loreal || Strex Hair Colour', duration: '60 min', price: '₹800' },
            { name: 'Revalon Hair Colour', duration: '60 min', price: '₹800' },
            { name: 'Hair Straightening', duration: '60 min', price: '₹1500' },
            { name: 'Dandruff Treatment', duration: '60 min', price: '₹1000' },
        ]
    },
    {
        category: "Spa & Wellness",
        services: [
            { name: 'Hair Spa With Ample', duration: '90 min', price: '₹800' },
            { name: 'Hair Spa Without Ample', duration: '90 min', price: '₹600 - 800' },
            { name: 'Head & Body Spa (1 Hr)', duration: '60 min', price: '₹1000' },
            { name: 'Pedicure', duration: '45 min', price: '₹600' },
            { name: 'Menicure', duration: '45 min', price: '₹300' },
            { name: 'Hair Fall Treatment', duration: '120 min', price: '₹800' },
        ]
    },
    {
        category: "Specialty Services",
        services: [
            { name: 'Facial', duration: '120 min', price: '₹700' },
            { name: 'Gold Facial', duration: '180 min', price: '₹1500' },
            { name: 'Hydra Facial 6 in 1', duration: '60 min', price: '₹3000' },
            { name: 'Tan(O3 || Raaga)', duration: '60 min', price: '₹500' },
            { name: 'Tan & Scrub', duration: '60 min', price: '₹500' },
            { name: 'Hair Patches', duration: '120 min', price: '₹20000' },
        ]
    }
];

// Flatten all services into a single array for easy access
export const allServices = serviceCategories.flatMap(category =>
    category.services.map(service => ({
        ...service,
        category: category.category
    }))
);

// Opening hours
export const OPENING_HOURS = {
    open: '7:00 AM',
    close: '10:30 PM'
};
