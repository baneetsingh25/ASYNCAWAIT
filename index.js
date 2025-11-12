const info = document.getElementById("info");


async function git() {
    try{
        const response = await fetch("https://api.github.com/users");
        if (!response.ok) {
            throw new Error("DATA NOT PRESENT");
            
        }
        const data = await response.json();

        for (const element of data) {
            const card = document.createElement("div");
            card.classList.add("card");
            let img = document.createElement("img");
            let heading2 = document.createElement("h2")
            img.src = `${element.avatar_url}`;
            img.style.width = "200px";
            img.style.height = "200px";
            img.style.margin = "10px";
            img.style.borderRadius = "10px";
            heading2.textContent = `Name: ${element.login}`;
            let heading3 = document.createElement('a');
            heading3.textContent = `github profile`;
            heading3.href = `${element.html_url}`;
            heading3.target =`blank`;
            card.appendChild(img);
            card.appendChild(heading2);
            card.appendChild(heading3);
            info.appendChild(card);
            
        }
    }catch(error){
        console.error("error loading images:",error);
        
    }

  }

git();



