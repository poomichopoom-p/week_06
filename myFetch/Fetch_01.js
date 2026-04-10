const url = "https://api.api-ninjas.com/v1/animals?name=cheetah";

fetch(url)
  .then((respones) => {
    return respones.json();
  })
  .then((data) => {
    console.log(data);
  })
  .catch((error) => {
    console.error("Something went wrong!", error);
  });
