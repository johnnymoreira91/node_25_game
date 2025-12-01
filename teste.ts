async function fetchData() {
  const result = await fetch('http://localhost:3001', {
    method: 'POST',
    body: JSON.stringify(
      {
        type: 'MAGE',
        name: 'Johnny'
      }
    )
  })
  console.log(result)
}

fetchData()