const url = "https://api.api-ninjas.com/v1/animals?name=Lion";
const options = {
    method: "GET",
    headers:{
      "X-Api-Key": "FKN5QRfowwu9W5qh0FkKud6DIJZVmLUn99I2MYTj",
      "Content-Type": "application/json"
    }
}

fetch(url,options)
  .then((respones) => {
    return respones.json();
  })
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.error("Something went wrong!", error);
  });