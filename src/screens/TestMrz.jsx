import React from "react";

const TestMrz = () => {
  return (
    <div>
      <div>
        <input
          type="file"
          id="photo"
          onChange={(e) => {
            let worker = initWorker();

            var reader = new FileReader();
            reader.onload = function (e) {
              worker.postMessage({
                cmd: "process",
                image: e.target.result,
              });
            };
            if (e.target.files.length) {
              reader.readAsDataURL(e.target.files[0]);
            }
          }}
        />
      </div>

      <div id="mrz-data"></div>
    </div>
  );
};

export default TestMrz;

function initWorker() {
  var blob = new Blob(
    [window.mrz_worker.toString().replace(/^function .+\{?|\}$/g, "")],
    { type: "text/javascript" }
  );

  var objectURL = URL.createObjectURL(blob);
  var worker = new Worker(objectURL);

  worker.addEventListener("message", async function (e) {
    var data = e.data;

    if (data.type == "result") {
      if (data.result.parsed.valid) {
        let parsed = data.result.parsed.fields;

        let html = ``;
        await Object.keys(parsed).map((field) => {
          html += `<div>
                    ${field} : ${parsed[field]}
              </div>`;
        });

        await Object.keys(parsed).map((field) => {
          console.log(`${field} : ${parsed[field]}`);
        });

        console.log(html);
        let mrz_data_element = document.getElementById("mrz-data");
        mrz_data_element.innerHTML = html;
      }
    } else if (data.type == "progress") {
      console.log("progress");
    } else if (data.type == "error") {
      console.log(data.error);
    }
  });
  return worker;
}
