function tbl_row(data) {
  return `
    <tr>
        <td>${data[0]}</td>
        <td>${data[1]}</td>
        <td>${data[2]}</td>
    </tr>`;
}

function tables(data) {
  return `
    <table>
        <thead>
          <tr>
            <th colspan="3" style="background-color: black; color: white;">${
              data.category.eng
            } <br/>${data.category.hindi}</th>
          </tr>
          <tr>
            <th>word</th>
            <th>pronunciation</th>
            <th>meaning</th>
          </tr>
        </thead>
        <tbody>
         ${data.words.map((wrd) => tbl_row(wrd)).join("")}
        </tbody>
    </table>`;
}

export default tables;
