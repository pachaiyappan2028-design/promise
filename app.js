let image = document.getElementById("image");
let name = document.getElementById("name");
let description = document.querySelector(".description");
let dob = document.getElementById("dob");
let gender = document.getElementById("gender");
let nationality = document.getElementById("nationality");
let inseeNo = document.getElementById("inseeNo");
let address1 = document.getElementById("address1");
let address2 = document.getElementById("address2");
let address3 = document.getElementById("address3");
let email = document.getElementById("email");
let cell = document.getElementById("cell");
let mobile = document.getElementById("mobile");
let username = document.getElementById("username");
let regAt = document.getElementById("regAt");
let uuid = document.getElementById("uuid");

async function dateConverter(date) {
	date = new Date(date);
	// Custom formatting:
	const day = date.getDate();
	const month = date.getMonth() + 1;
	const year = date.getFullYear();
	console.log(`${day}/${month}/${year}`);
	return `${day}/${month}/${year}`;
}

function fetchNewUser() {
	fetch("https://randomuser.me/api")
		.then(async (res) => {
			let data = await res.json();
			data = data.results[0];
			image.src = data.picture.large;
			name.innerText = `${data.name.first} ${data.name.last}`;
			description.innerText = data.location.timezone.description;
			dob.innerText = await dateConverter(data.dob.date);
			gender.innerText = data.gender;
			nationality.innerText = data.nat;
			inseeNo.innerText = data.id.value;
			address1.innerText = `${data.location.street.number} ${data.location.street.name}`;
			address2.innerText = `${data.location.city} ${data.location.state}`;
			address3.innerText = `${data.location.country} ${data.location.postcode}`;
			email.innerText = data.email;
			cell.innerText = data.cell;
			mobile.innerText = data.phone;
			username.innerText = data.login.username;
			regAt.innerText = await dateConverter(data.registered.date);
			uuid.innerText = data.login.uuid;

			console.log("Data ===>", data, data.gender);
		})
		.catch((e) => {
			console.log("Error in fetch function", e);
		});
}

fetchNewUser();
