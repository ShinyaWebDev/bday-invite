export type EventDetails = {
    title: string;
    missionCode: string;
    subtitle: string;
    agentGreeting: string;
    location: string;
    locationDetail: string;
    locationMapsUrl: string;
    time: string;
    date: string;
    dinner: string;
    dinnerNote: string;
    heroName: string;
    signoff: string;
};

export const eventDetails: EventDetails = {
    title: "Mission: Build the Birthday Squad",
    missionCode: "MISSION // CLASSIFIED",
    subtitle: "A special birthday mission is about to begin...",
    agentGreeting: "Attention, Agent!",
    location: "LEGO Land Chadstone",
    locationDetail: "Chadstone Shopping Centre, Melbourne",
    locationMapsUrl: "https://maps.google.com/?q=LEGOLAND+Discovery+Centre+Chadstone+Melbourne",
    time: "3:45 PM",
    date: "Saturday, 21 March 2026",
    dinner: "TBA",
    dinnerNote: "Details to follow — stay tuned, Agent.",
    heroName: "Leon",
    signoff: "See you there, Agent! 🧱",
};
