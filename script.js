const users = [
    {
        name: "amisha rathore",
        pic: "https://i.pinimg.com/736x/cd/9b/1c/cd9b1cf5b96e8300751f952488d6c002.jpg",
        bio: "silent chaos in a loud world 🌑🖤 | not for everyone"
    },

    {
        name: "kiara mehta",
        pic: "https://i.pinimg.com/736x/1f/2f/85/1f2f856bf3a020ed8ee9ecb3306ae074.jpg",
        bio: "main character energy 🎬 | coffee > everything ☕✨"
    },

    {
        name: "isha oberoi",
        pic: "https://i.pinimg.com/736x/23/48/7e/23487ef1268cfe017047a0640318c0d0.jpg",
        bio: "walking through dreams in doc martens 🖤☁️ | late night thinker"
    },

    {
        name: "Ojin Oklawa",
        pic: "https://i.pinimg.com/736x/01/be/94/01be94b0b5bf03a50b5d6c4bfec78063.jpg",
        bio: "too glam to give a damn 💅 | filter free soul"
    },

    {
        name: "aarav sharma",
        pic: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
        bio: "chasing dreams 🚀 | building my own path 💻"
    },

    {
        name: "riya kapoor",
        pic: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
        bio: "coffee lover ☕ | sunsets & good vibes 🌅"
    },

    {
        name: "kabir malhotra",
        pic: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
        bio: "code. coffee. repeat. 💻☕ | tech enthusiast"
    },

    {
        name: "ananya singh",
        pic: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce",
        bio: "creating memories ✨ | living in the moment 🌸"
    },

    {
        name: "rohan verma",
        pic: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
        bio: "less perfection, more authenticity 🖤 | traveler 🌍"
    },

    {
        name: "meera joshi",
        pic: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
        bio: "dreamer by night 🌙 | artist by heart 🎨"
    },

    {
        name: "dev raj",
        pic: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128",
        bio: "work hard. stay humble. 💪 | never settle."
    },

    {
        name: "sana khan",
        pic: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
        bio: "good energy only ✨ | making every day count 🌻"
    },


    // NEW USERS
    {
        name: "diya bansal",
        pic: "https://randomuser.me/api/portraits/women/32.jpg",
        bio: "soft heart, strong mind 🌸 | living life my way ✨"
    },

    {
        name: "tanay rawat",
        pic: "https://randomuser.me/api/portraits/men/32.jpg",
        bio: "good vibes only 😎 | creating my own story 🚀"
    },

    {
        name: "mohit chhabra",
        pic: "https://randomuser.me/api/portraits/men/52.jpg",
        bio: "aesthetic overload 🎧 | living one day at a time 🌆"
    },

    {
        name: "rihaan mehta",
        pic: "https://randomuser.me/api/portraits/men/75.jpg",
        bio: "building ideas into reality 💻 | stay curious 🔥"
    },

    {
        name: "avisha roy",
        pic: "https://randomuser.me/api/portraits/women/65.jpg",
        bio: "collecting moments, not things 🌷 | dream big ✨"
    },

    {
        name: "arjun kapoor",
        pic: "https://randomuser.me/api/portraits/men/41.jpg",
        bio: "coffee addict ☕ | developer by choice 💻"
    },

    {
        name: "myra sen",
        pic: "https://randomuser.me/api/portraits/women/49.jpg",
        bio: "sunshine mixed with a little chaos ☀️🌪️"
    }
];






const cardsContainer = document.querySelector(".cards");
const inp = document.querySelector(".search");

function showUsers(users) {

    cardsContainer.innerHTML = "";

    // IF NO USER FOUND
    if(users.length === 0) {
        cardsContainer.innerHTML = `<h2 class="no-user">No User Found</h2>`;
        return;
    }

    users.forEach(user => {

        // Card
        const card = document.createElement("div");
        card.classList.add("card");

        // Image
        const img = document.createElement("img");
        img.src = user.pic;
        img.classList.add("bg-img");
        img.alt = user.name;

        // Blurred layer
        const blurredLayer = document.createElement("div");
        blurredLayer.classList.add("blurred-layer");
        blurredLayer.style.backgroundImage = `url(${user.pic})`;

        // Content
        const content = document.createElement("div");
        content.classList.add("content");

        // Heading
        const heading = document.createElement("h3");
        heading.textContent = user.name;

        // Paragraph
        const paragraph = document.createElement("p");
        paragraph.textContent = user.bio;

        // Build content
        content.appendChild(heading);
        content.appendChild(paragraph);

        // Build card
        card.appendChild(img);
        card.appendChild(blurredLayer);
        card.appendChild(content);

        // Add card
        cardsContainer.appendChild(card);
    });
}


// Show all users initially
showUsers(users);


// Search
inp.addEventListener("input", () => {

    const searchValue = inp.value.toLowerCase().trim();

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().startsWith(searchValue)
    );

    showUsers(filteredUsers);
});