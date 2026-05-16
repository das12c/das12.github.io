const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
    const mySrc = myImage.getAttribute("src");
    if (mySrc === "images/firefox.jpg") {
        myImage.setAttribute("src", "images/firefox-second-image.jpg");
    } else {
        myImage.setAttribute("src", "images/firefox.jpg");
    }
});

// show user name in the title
const myHeading = document.querySelector('h1');
const myButton = document.querySelector('button');

// Read user name from local storage
const userName = localStorage.getItem('name');

function setUserName() {
    const myName = prompt('Please enter user name');

    if (myName) {
        localStorage.setItem('name', myName);
        myHeading.textContent = `Mozilla is cool, ${myName}`;
    }

    // (!myName && !userName) ?
    //     setUserName() :
    //     myHeading.textContent = `Mozilla is cool, ${userName}`;

}

userName ?
    myHeading.textContent = `Mozilla is cool, ${userName}` :
    setUserName();

myButton.addEventListener('click', () => {
    setUserName();
});