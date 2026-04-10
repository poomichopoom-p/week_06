function getAllAnimalsByLetter(letter) {
//   let offset = 0;
  let allResults = [];

  const url = `https://api.api-ninjas.com/v1/animals?name=${letter}`;
  return fetch(url, {
    headers: { "X-Api-Key": "FKN5QRfowwu9W5qh0FkKud6DIJZVmLUn99I2MYTj" },
  })
    .then((response) => response.json())
    .then((data) => {
      if (data.length > 0) {
        allResults.push(...data);
        // offset += 20; // Move to the next "page"
      }

      console.log(
        `Found ${allResults.length} animals containing the letter ${letter}`,
      );
      console.log(allResults);
    });
}

getAllAnimalsByLetter("a");