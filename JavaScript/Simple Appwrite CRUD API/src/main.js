import "./style.css";
import { Client, Databases, ID } from "appwrite";
import.meta.env.VITE_PROJECT_ID;
import.meta.env.VITE_DATABASE_ID;
import.meta.env.VITE_COLLECTION_ID;

// APPWRITE CLIENT CONNECTION
const client = new Client()
  .setEndpoint("https://cloud.appwrite.io/v1")
  .setProject(import.meta.env.VITE_PROJECT_ID);
const databases = new Databases(client);

// UI COMPONENTS
const form = document.querySelector("form");
form.addEventListener("submit", addJob);

// CREATE | POST
function addJob(e) {
  const job = e.preventDefault();
  databases.createDocument(
    import.meta.env.VITE_DATABASE_ID,
    import.meta.env.VITE_COLLECTION_ID,
    ID.unique(),
    {
      "company-name": e.target.companyName.value,
      "date-added": e.target.dateAdded.value,
      role: e.target.role.value,
      location: e.target.location.value,
      "position-type": e.target.postitionType.value,
      source: e.target.source.value,
    }
  );
  job.then(
    function (job) {
      addJobsToDom();
      location.reload();
    },
    function (error) {
      console.log(error);
    }
  );
  form.reset();
}

// READ | GET
async function addJobsToDom() {
  document.querySelector("ul").innerHTML = "";
  let response = await databases.listDocuments(
    import.meta.env.VITE_DATABASE_ID,
    import.meta.env.VITE_COLLECTION_ID
  );
  response.documents.forEach((job) => {
    const li = document.createElement("li");
    li.textContent = `${job["company-name"]} ${job["date-added"]} ${job["role"]} ${job["location"]} ${job["position-type"]} ${job["source"]} coffee chat? ${job["chat"]} `;

    li.id = job.$id;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🧨 ";
    deleteBtn.onclick = () => removeJob(job.$id);

    const coffeeBtn = document.createElement("button");
    coffeeBtn.textContent = "🍵";
    coffeeBtn.onclick = () => updateChat(job.$id);

    li.appendChild(coffeeBtn);
    li.appendChild(deleteBtn);

    document.querySelector("ul").appendChild(li);
  });

  // DELETE
  async function removeJob(id) {
    const result = await databases.deleteDocument(
      import.meta.env.VITE_DATABASE_ID,
      import.meta.env.VITE_COLLECTION_ID,
      id // documentId
    );
    document.getElementById(id).remove();
  }

  // UPDATE | PUT
  function updateChat(id) {
    const result = databases.updateDocument(
      import.meta.env.VITE_DATABASE_ID,
      import.meta.env.VITE_COLLECTION_ID,
      id, // documentId
      { chat: true } // data (optional)
      // permissions (optional)
    );
    result.then(function () {
      location.reload();
    });
  }
}

addJobsToDom();
