const allDogs = [
    {
        dogName: "Abby",
        breed: "Boxer Mix",
        age: 4
    },
    {
        dogName: "Andy",
        breed: "Terrier, American Pit Bull Mastiff",
        age: 6
    },
    {
        dogName: "Anthony",
        breed: "Terrier, Pit Bull Mix",
        age: 7
    },
    {
        dogName: "Apollo",
        breed: "Terrier, Pit Bull Mix",
        age: 4
    },
    {
        dogName: "Auggie",
        breed: "Terrier Mix",
        age: 2
    },
    {
        dogName: "Axel",
        breed: "Terrier, American Pit Bull Mix",
        age: 3
    },
    {
        dogName: "Bane",
        breed: "Terrier, Pit Bull Mix",
        age: 2
    },
    {
        dogName: "Barnaby",
        breed: "Terrier Mix",
        age: 11
    },
    {
        dogName: "Basil",
        breed: "Terrier, Staffordshire Bull Mix",
        age: 2
    },
    {
        dogName: "Bear",
        breed: "German Shepherd Mix",
        age: 3
    }
];

function filterDogs() {
    const minAge = parseInt(document.getElementById("minAge").value);
    const resultsDiv = document.getElementById("results");
    resultsDiv.innerHTML = "";

    if (isNaN(minAge)) {
        resultsDiv.innerHTML = "<p>Please enter a valid age.</p>";
        return;
    }

    let selectedDogs = [];

    allDogs.forEach(dog => {
        if (dog.age >= minAge) {
            selectedDogs.push(dog);
        }
    });

    const list = document.createElement("ul");
    selectedDogs.forEach(dog => {
        const item = document.createElement("li");
        item.textContent = `${dog.dogName} - ${dog.breed}, ${dog.age} years old`;
        list.appendChild(item);
    });
    resultsDiv.appendChild(list);
}