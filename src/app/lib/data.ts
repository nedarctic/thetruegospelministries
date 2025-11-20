export const coreValues: { [key: string]: string }[] = [
    { "Godliness": "We exercise godliness through the guided ways of the word of God which is profitable in all things, having the promise of life which now is and that which is to come. This is achieved through being filled with the holy spirit of God and acceptance of his will." },
    { "Obedience": "This value ensures that the church consent and do the commandments of God and does not provoke him to wrath. It brings the blessing of God to the people and deliverance from all enemies and diseases." },
    { "Righteousness": "He that works righteousness is accepted with God. This value ensures a Christian lives and walks in ways pleasant to God and void of sin for so fulfils he the will of God."},
    { "Truth and truthfulness": "The foundation of true living is by truthfulness and true worship is by truth. These values build a good and acceptable relationship between God and man as well as man and man"},
    { "Faithfulness": "As God is faithful in all his ways so should believers be also. This value ensures that everyone shall keep covenant with God and among one another."},
    { "Diligence": "To obtain all things pertaining to this life and the life to come, a Christian should be diligent in prayer, keeping of the soul, teaching the children the ways of God and in hearkening to God’s ways including in service to him."},
    { "Holiness": "This value shall ensure that the Christian in this church shall live a live acceptable to God and in ways defined by the holy scriptures and walking like Jesus walked upon the face of the earth without which they will not see the LORD."},
    { "Charity": "The church shall be compassionate to mankind in provision of helps to the poor and widows and ensuring that the word of God is profitable to the saving of their souls and satisfaction of their earthly needs."},
];

export const beliefs: { [key: string]: string }[] = [
    { "One God, the Father of All": "We believe in one God who is the father of all and in him are all things Eph 4:6" },
    { "Jesus Christ, the Son of God": "We believe that Jesus Christ is the Son of God. Matt 16:13-18" },
    { "Salvation through Truth and Baptism": "We believe in salvation through the belief of the word of truth and baptism in the name of Jesus Christ in much waters Acts 2:37-41" },
    { "Receiving the Holy Spirit through Laying on of Hands": "We believe in laying on of hands by the prophets and apostles to receive the gift of the Holy ghost, the spirit of Truth" },
    { "One Faith in Jesus Christ": "We believe in one faith of Jesus Christ Rev 14:12 ;Eph 4:5" },
    { "Forgiveness Through the Blood of Christ": "We believe in remission of sins and forgiveness through the blood of Jesus Christ I Pt18-21" },
    { "Power in Prayer and Supplication": "We believe in fervent and consistent prayers and supplications of the spirit for growth Eph 6:18; Luke 18:1-8" },
    { "Built on the Foundation of the Prophets and Apostles": "We believe in the foundation of the prophets and the apostles Jesus Christ being the chief corner stone. Thus, the church is led, fed and preserved by the prophet’s ministry. Hosea 12:13, Eph 2:19-21" },
    { "Purifying the Soul through Obedience and Love": "We believe in purification of Souls through obeying of the truth through the spirit unto unfeigned love of the brethren. I Pt 1:22" },
    { "Living by the Ten Commandments": "We believe in the ten commandments of God through which we receive the blessings of God. Deut 28:1-15" }
];

export const staffAndLeaders: {name: string, designation: string, image: string}[] = [
    {name: "Charles Langat", designation: "Prophet of God", image: "/charleslangat.jpg"},
    {name: "Wilson Maina", designation: "Prophet of God", image: "/wilsonmaina.jpg"},
    {name: "Reuben Momanyi", designation: "Prophet of God", image: "/reubenmomanyi.jpg"},
    {name: "Wincer Rotich", designation: "Apostle of Christ", image: "/wincerrotich.jpg"},
    {name: "Shadrack Terer", designation: "Apostle of Christ", image: "/shadrackterer.jpg"},
    {name: "Caleb Omondi", designation: "Apostle of Christ", image: "/calebomondi.jpg"},
    {name: "Philip Tonui", designation: "Apostle of Christ", image: "/philiptonui.jpg"},
    {name: "Irene Lukas", designation: "Preacher of Truth", image: "/irenelukas.jpg"},
    {name: "Zeddy Christopher", designation: "Preacher of Truth", image: "/zeddychristopher.jpg"},
    {name: "Elizabeth Wawira", designation: "Preacher of Truth", image: "/elizabethwawira.jpg"},
    {name: "Moses Langat", designation: "Administrator", image: "/moseslangat.jpg"},
    {name: "Luke Tumuyan", designation: "Chairman", image: "/luketumuyan.jpg"},
    {name: "Kelvin Kimutai", designation: "Compliance", image: "/kelvinkimutai.jpg"}
];

export const faqs: {question: string, answer: string}[] = [
    { question: "What does it mean to live a godly life according to your church?", answer: "Living a godly life means being filled with the Holy Spirit, walking in obedience to God's Word, and accepting His will daily. It is profitable both in this life and the life to come, as we aim to reflect Christ in our conduct, thoughts, and actions."},
    { question: "Why is obedience to God emphasized so strongly?", answer: "Obedience is central because it invites God's blessings, protection, and deliverance. By keeping His commandments and avoiding rebellion, we walk in His favor and remain in covenant with Him, just as the scriptures instruct."},
    { question: "How does the church define righteousness and holiness?", answer: "Righteousness is living in a way that is morally upright and pleasing to God, while holiness is separation from sin and dedication to God's ways. Without holiness, no one shall see the Lord (Hebrews 12:14), and both are achieved through the Word, prayer, and walking as Christ walked."},
    { question: "What role does truth play in worship and daily life?", answer: "Truth is the foundation of acceptable worship and sincere Christian living. Jesus said true worshipers must worship in spirit and in truth (John 4:24). Truthfulness builds trust with God and others, fostering genuine relationships and spiritual maturity."},
    { question: "How is salvation received in this ministry?", answer: "Salvation is received through faith in the truth of God’s Word, repentance, baptism in the name of Jesus Christ, and the receiving of the Holy Spirit through the laying on of hands. It is a transformation that leads to a life of obedience and holiness."},
    { question: "What does your church believe about the power of prayer?", answer: "We believe prayer and supplication are essential to spiritual growth and overcoming life's challenges. Fervent prayer strengthens our relationship with God and aligns us with His will, as taught in Ephesians 6:18 and Luke 18:1-8."},
    { question: "How does the church practice charity and community support?", answer: "We express charity through compassion—helping widows, the poor, and anyone in need. Charity is not just about giving materially but also ensuring that others hear and benefit from the Word of God, leading to both spiritual and earthly fulfillment."},
]

enum eventsEnum {
    meeting = "Meeting",
    socialEvent = "Social Event",
    crusade = "Powerful Gospel Crusade"
}

export const events: {place: string, type: eventsEnum, date: string, startDate: string, endDate: string, month: string, year: string, poster: string}[] = [
    {place: "Tala", type: eventsEnum.crusade, date: "27-28th", startDate: "2025-06-27", endDate: "2025-06-28", month: "June", year: "2025", poster: "/talameeting2025.jpg"},
    {place: "Kunyak", type: eventsEnum.crusade, date: "27-28th", startDate: "2025-06-27", endDate: "2025-06-28", month: "June", year: "2025", poster: "/kunyakmeeting2025.jpg"},
    {place: "Chepkinoyo", type: eventsEnum.crusade, date: "30-31st", startDate: "2025-05-30", endDate: "2025-05-31", month: "May", year: "2025", poster: "/chepkinoyomeeting2025.jpg"},
    {place: "Mulot", type: eventsEnum.crusade, date: "11-13th", startDate: "2025-12-11", endDate: "2025-12-13", month: "December", year: "2025", poster: "/Mulot Crusade 2025.jpg"},
];

export const loginImages = [
    { path: "/login1.jpg", alt: "Saints in Prayer with Charles" },
    { path: "/login2.jpg", alt: "Eagle soaring in sunlit skies" },
    { path: "/login3.jpg", alt: "Saints listening keenly to the word" },
    { path: "/login4.jpg", alt: "Charles praying for the sick to be healed" },
    { path: "/login5.jpg", alt: "Shadrack praying for the sick to be healed" },
    { path: "/login6.jpg", alt: "Abraham praying for the sick to be healed" },
    { path: "/login7.jpg", alt: "Shadrack posing with a smile" },
    { path: "/login8.jpg", alt: "Saints in prayer" },
    { path: "/login9.jpg", alt: "Saints singing and praising God" },
    { path: "/login10.jpg", alt: "Charles the prophet ministering" },
    { path: "/login11.jpg", alt: "Wincer the Apostle and Abraham the Evangelist ministering" },
    { path: "/login12.jpg", alt: "The True Gospel Ministries black logo" },
    { path: "/login13.jpg", alt: "The True Gospel Ministries white logo" },
];
