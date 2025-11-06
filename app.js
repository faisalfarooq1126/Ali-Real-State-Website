var firebaseConfig={apiKey:"AIzaSyASdQR9gTLuKXC-6mqySKbf1qE_CIFP7RI",authDomain:"addtocarts-3d977.firebaseapp.com",projectId:"addtocarts-3d977",storageBucket:"addtocarts-3d977.appspot.com",messagingSenderId:"704691350297",appId:"1:704691350297:web:392b955a01e8ff8b6eb388",measurementId:"G-VMV3T5W4VN"},app=firebase.initializeApp(firebaseConfig),db=firebase.database();function addToCart(e){var t=readProps().find(t=>t.id===e);if(!t){alert("Property not found");return}var a=JSON.parse(localStorage.getItem("cart")||"[]"),i=a.find(t=>t.id===e);if(i?(i.quantity=(i.quantity||1)+1,i.totalPrice=i.quantity*parseFloat(i.price)):(t.quantity=1,t.totalPrice=parseFloat(t.price),a.push(t)),localStorage.setItem("cart",JSON.stringify(a)),updateCartUI(),"undefined"!=typeof firebase&&firebase.database){let l=firebase.database().ref("Carts");l.once("value").then(a=>{let n=!1;a.forEach(t=>{let a=t.val();a.id===e&&(l.child(t.key).update({quantity:i.quantity,totalPrice:i.totalPrice}),n=!0)}),n||l.push({...t,quantity:t.quantity,totalPrice:t.totalPrice})}).catch(e=>console.error("Firebase Error:",e))}alert("Item added to cart successfully!")}function updateCartUI(){var e=JSON.parse(localStorage.getItem("cart")||"[]"),t=document.getElementById("cartCount");if(t){var a=e.reduce((e,t)=>e+(t.quantity||1),0);t.textContent=a}var i=document.getElementById("cartTableBody");i&&(i.innerHTML="",e.forEach((e,t)=>{var a=e.quantity||1,l=parseFloat(e.price)||0,n=document.createElement("tr");n.innerHTML=`
      <td>${t+1}</td>
      <td><img src="${e.img}" width="60" height="40"></td>
      <td>${e.title}</td>
      <td>${e.location}</td>
      <td>${l.toLocaleString()}</td>
      <td>${a}</td>
      <td>${(a*l).toLocaleString()}</td>
      <td><button onclick="removeFromCart(${e.id})">Remove</button></td>
    `,i.appendChild(n)}))}function removeFromCart(e){var t=JSON.parse(localStorage.getItem("cart")||"[]"),a=t.find(t=>t.id===e);if(t=t.filter(t=>t.id!==e),localStorage.setItem("cart",JSON.stringify(t)),updateCartUI(),"undefined"!=typeof firebase&&firebase.database&&a){var i=firebase.database().ref("Carts");i.once("value",t=>{t.forEach(t=>{let a=t.val();a.id===e&&i.child(t.key).remove().then(()=>console.log("Deleted from Firebase:",e)).catch(e=>console.error("Firebase delete error:",e))})})}}function deleteFromCart(e){removeFromCart(e)}updateCartUI();var LS_USERS="re_users_v2",LS_PROPS="re_props_v2",LS_CURR="re_curr_v2";function saveUsers(e){localStorage.setItem(LS_USERS,JSON.stringify(e||[]))}function readUsers(){try{return JSON.parse(localStorage.getItem(LS_USERS)||"[]")}catch(e){return[]}}function saveProps(e){localStorage.setItem(LS_PROPS,JSON.stringify(e||[]))}function readProps(){try{return JSON.parse(localStorage.getItem(LS_PROPS)||"[]")}catch(e){return[]}}function setCurr(e){localStorage.setItem(LS_CURR,JSON.stringify(e||null)),updateAuthUI()}function getCurr(){try{return JSON.parse(localStorage.getItem(LS_CURR)||"null")}catch(e){return null}}function renderGrid(e){var t=document.getElementById("propsGrid");t.innerHTML="",e.forEach(e=>{var a=document.createElement("div");a.className="card",a.innerHTML=`
      <img src="${e.img||""}" alt="${escapeHtml(e.title)}" />
      <div class="card-body"style= >
        <h3>${escapeHtml(e.title)}</h3>
        <div class="muted">${escapeHtml(e.location)} • ${escapeHtml(e.type)}</div>
        <div class="muted">Area: ${escapeHtml(e.area)} • Beds: ${e.beds||0} • Baths: ${e.baths||0}</div>
        <div class="price">${formatCurrency(e.price)}</div>
        <div class="card-actions">
          <button class="small" onclick="openDetail(${e.id})">View</button>
          <button class="small" onclick="addToCart(${e.id})">Add to Cart</button>
          <button class="small" onclick="deleteFromCart(${e.id})">Delete</button>
          <button class="small" onclick="editProperty(${e.id})" style="${isAdmin()?"":"display:none"}">Edit</button>
          <button class="small" onclick="deleteProperty(${e.id})" style="${isAdmin()?"":"display:none"}">Delete</button>
        </div>
      </div>
    `,t.appendChild(a)})}function applyFilters(){var e=document.getElementById("q").value.trim().toLowerCase(),t=document.getElementById("filterType").value,a=parseInt((document.getElementById("minPrice").value||"0").replace(/,/g,""))||0,i=parseInt((document.getElementById("maxPrice").value||"0").replace(/,/g,""))||0,l=readProps();renderGrid(l=l.filter(l=>{var n=!e||l.title.toLowerCase().includes(e)||l.location.toLowerCase().includes(e)||(l.desc||"").toLowerCase().includes(e),r="any"===t||l.type===t,d=!a||l.price>=a,o=!i||l.price<=i;return n&&r&&d&&o}))}function resetAddForm(){["pTitle","pLocation","pPrice","pArea","pBeds","pBaths","pLat","pLng"].forEach(e=>document.getElementById(e).value=""),document.getElementById("pImage").value=""}function addProperty(){if(!isAdmin()){alert("Only logged-in admin can add. Please sign up/login.");return}var e=document.getElementById("pTitle").value.trim(),t=document.getElementById("pLocation").value.trim(),a=document.getElementById("pType").value,i=Number(document.getElementById("pPrice").value)||0,l=document.getElementById("pArea").value.trim(),n=Number(document.getElementById("pBeds").value)||0,r=Number(document.getElementById("pBaths").value)||0,d=parseFloat(document.getElementById("pLat").value)||null,o=parseFloat(document.getElementById("pLng").value)||null,s=document.getElementById("pImage");if(!e||!t||!i){alert("Please fill title, location and price");return}if(s.files&&s.files[0]){var p=new FileReader;p.onload=function(s){saveNewProperty({title:e,location:t,type:a,price:i,area:l,beds:n,baths:r,lat:d,lng:o,img:s.target.result,desc:""})},p.readAsDataURL(s.files[0])}else saveNewProperty({title:e,location:t,type:a,price:i,area:l,beds:n,baths:r,lat:d,lng:o,img:"https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200",desc:""})}function saveNewProperty(e){var t=readProps(),a=Date.now();t.push(Object.assign({id:a},e)),saveProps(t),resetAddForm(),applyFilters(),alert("Property added (saved locally).")}function deleteProperty(e){if(!isAdmin()){alert("Only admin");return}confirm("Delete this property?")&&(saveProps(readProps().filter(t=>t.id!==e)),applyFilters())}function editProperty(e){if(!isAdmin()){alert("Only admin");return}var t=readProps();let a=t.find(t=>t.id===e);if(!a){alert("Not found");return}openModal("detailModal",`
    <h2>Edit Property</h2>
    <div style="display:grid;gap:8px">
      <input id="editTitle" value="${escapeAttr(a.title)}" placeholder="Title" />
      <input id="editLocation" value="${escapeAttr(a.location)}" placeholder="Location" />
      <select id="editType">
        <option ${"house"===a.type?"selected":""} value="house">House</option>
        <option ${"apartment"===a.type?"selected":""} value="apartment">Apartment</option>
        <option ${"land"===a.type?"selected":""} value="land">Land</option>
      </select>
      <input id="editPrice" value="${a.price}" placeholder="Price" />
      <input id="editArea" value="${escapeAttr(a.area)}" placeholder="Area" />
      <input id="editBeds" value="${a.beds||0}" placeholder="Beds" />
      <input id="editBaths" value="${a.baths||0}" placeholder="Baths" />
      <input id="editLat" value="${a.lat||""}" placeholder="Latitude" />
      <input id="editLng" value="${a.lng||""}" placeholder="Longitude" />
      <input type="file" id="editImage" />
      <div style="display:flex;gap:8px;margin-top:8px">
        <button class="btn" onclick="closeModal('detailModal')">Cancel</button>
        <button class="btn-primary" onclick="saveEdit(${a.id})">Save</button>
      </div>
    </div>
  `)}function saveEdit(e){var t=readProps(),a=t.findIndex(t=>t.id===e);if(-1===a){alert("Error");return}var i=t[a];i.title=document.getElementById("editTitle").value.trim(),i.location=document.getElementById("editLocation").value.trim(),i.type=document.getElementById("editType").value,i.price=Number(document.getElementById("editPrice").value)||0,i.area=document.getElementById("editArea").value.trim(),i.beds=Number(document.getElementById("editBeds").value)||0,i.baths=Number(document.getElementById("editBaths").value)||0,i.lat=parseFloat(document.getElementById("editLat").value)||null,i.lng=parseFloat(document.getElementById("editLng").value)||null;var l=document.getElementById("editImage");if(l.files&&l.files[0]){var n=new FileReader;n.onload=function(e){i.img=e.target.result,saveProps(t),applyFilters(),closeModal("detailModal"),alert("Saved")},n.readAsDataURL(l.files[0])}else saveProps(t),applyFilters(),closeModal("detailModal"),alert("Saved")}function openDetail(e){var t=readProps().find(t=>t.id===e);t&&(openModal("detailModal",`
    <h2>${escapeHtml(t.title)}</h2>
    <img src="${t.img||""}" alt="" style="width:100%;border-radius:8px;height:260px;object-fit:cover;margin-top:8px" />
    <p style="margin-top:8px" class="muted">${escapeHtml(t.location)} • ${escapeHtml(t.type)}</p>
    <p style="margin-top:6px">${escapeHtml(t.desc||"")}</p>
    <div style="display:flex;gap:8px;margin-top:8px;flex-wrap:wrap">
      <div class="small">Area: ${escapeHtml(t.area)}</div>
      <div class="small">Beds: ${t.beds||0}</div>
      <div class="small">Baths: ${t.baths||0}</div>
      <div class="small">${formatCurrency(t.price)}</div>
    </div>
    <div id="map"></div>
  `),setTimeout(()=>{document.getElementById("map").innerHTML="";var e=null===t.lat||isNaN(t.lat)?24.8607:t.lat,a=null===t.lng||isNaN(t.lng)?67.0011:t.lng,i=L.map("map").setView([e,a],13);L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:"\xa9 OpenStreetMap contributors"}).addTo(i),L.marker([e,a]).addTo(i).bindPopup(t.title).openPopup()},260))}function isAdmin(){let e=getCurr();return e&&e.isAdmin}function updateAuthUI(){var e=getCurr();document.getElementById("loginBtn").style.display=e?"none":"inline-block",document.getElementById("signupBtn").style.display=e?"none":"inline-block",document.getElementById("profileBtn").style.display=e?"inline-block":"none",document.getElementById("profileBtn").textContent=e?e.name:"",document.getElementById("adminControls").style.display=e&&e.isAdmin?"":"none"}function openAuth(e){document.getElementById("authTitle").textContent="login"===e?"Login":"Sign Up";var t="login"===e?`
    <input id="aEmail" placeholder="Email" />
    <input id="aPassword" type="password" placeholder="Password" />
    <div style="display:flex;gap:8px">
      <button class="btn" onclick="closeModal('authModal')">Cancel</button>
      <button class="btn-primary" onclick="doLogin()">Login</button>
    </div>
  `:`
    <input id="sName" placeholder="Full name" />
    <input id="sEmail" placeholder="Email" />
    <input id="sPassword" type="password" placeholder="Password" />
    <div style="display:flex;gap:8px">
      <button class="btn" onclick="closeModal('authModal')">Cancel</button>
      <button class="btn-primary" onclick="doSignup()">Create</button>
    </div>
  `;document.getElementById("authForms").innerHTML=t,openModal("authModal")}function doSignup(){var e=document.getElementById("sName").value.trim(),t=document.getElementById("sEmail").value.trim(),a=document.getElementById("sPassword").value.trim();if(!e||!t||!a){alert("Fill all");return}var i=readUsers();if(i.some(e=>e.email===t)){alert("Email exists");return}var l=Date.now();i.push({id:l,name:e,email:t,password:a,isAdmin:!1}),saveUsers(i),alert("Account created. Please login."),closeModal("authModal")}function doLogin(){var e=document.getElementById("aEmail").value.trim(),t=document.getElementById("aPassword").value.trim(),a=readUsers().find(a=>a.email===e&&a.password===t);if(!a){alert("Invalid credentials");return}setCurr({id:a.id,name:a.name,email:a.email,isAdmin:!!a.isAdmin}),closeModal("authModal"),alert("Logged in as "+a.name)}function openModal(e,t){var a=document.getElementById(e);t&&("detailModal"===e&&a.querySelector(".modal #detailContent"),"detailModal"===e&&(a.querySelector("#detailContent").innerHTML=t),"authModal"===e&&(document.getElementById("authForms").innerHTML=t)),a.style.display="flex"}function closeModal(e){document.getElementById(e).style.display="none"}function sendContact(e){e.preventDefault(),alert("Thank you! We will contact you soon."),e.target.reset()}function formatCurrency(e){return e?"PKR "+Number(e).toLocaleString():"PKR 0"}function escapeHtml(e){return e?String(e).replace(/[&<>"']/g,function(e){return({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]}):""}function escapeAttr(e){return(e||"").replace(/"/g,"&quot;")}function doLogout(){setCurr(null),closeModal("authModal"),alert("Logged out")}!function e(){if(0===readUsers().length&&saveUsers([{id:1,name:"ali",email:"alirealestate@email.com",password:"ali123",isAli:!0}]),0===readProps().length){var t=Date.now();saveProps([{id:t+1,title:"Seaview Luxury Villa",location:"Clifton, Karachi",type:"house",price:42e6,area:"5200 sqft",beds:6,baths:5,img:"./images/slv.jpg",desc:"Luxury villa with sea view and private pool."},{id:t+2,title:"Modern Apartment",location:"DHA Karachi",type:"apartment",price:125e5,area:"1400 sqft",beds:3,baths:3,img:"./images/md.jpg",desc:"Contemporary apartment with amenities."},{id:t+3,title:"Family Home",location:"Gulshan-e-Iqbal, Karachi",type:"house",price:95e5,area:"2000 sqft",beds:4,baths:3,img:"./images/fh.jpg",desc:"Comfortable family home in quiet neighborhood."},{id:t+4,title:"City Center Flat",location:"Gulberg, Lahore",type:"apartment",price:135e5,area:"1300 sqft",beds:3,baths:2,img:"./images/citycenterflat.jpeg",desc:"Elegant flat near shopping and schools."},{id:t+5,title:"Greenfield Plot",location:"Super Highway, Karachi",type:"land",price:38e5,area:"6000 sqft",beds:0,baths:0,img:"./images/greenfieldplot.webp",desc:"Spacious plot suitable for development."},{id:t+6,title:"Luxury Bungalow",location:"F-7, Islamabad",type:"house",price:32e6,area:"4500 sqft",beds:5,baths:4,img:"./images/luxurxyBanglow.jpg",desc:"Bungalow in a premium location."},{id:t+7,title:"Downtown Apartment",location:"Blue Area, Islamabad",type:"apartment",price:11e6,area:"900 sqft",beds:2,baths:2,img:"./images/downtown.jpg",desc:"Compact apartment near offices."},{id:t+8,title:"Industrial Plot",location:"Sialkot Industrial Area",type:"land",price:15e6,area:"10000 sqft",beds:0,baths:0,img:"./images/industrial.jpeg",desc:"Ideal for commercial/industrial use."},{id:t+9,title:"Heritage Home",location:"Old City, Hyderabad",type:"house",price:48e5,area:"1800 sqft",beds:3,baths:2,img:"./images/heritage.jpg",desc:"Classic home with heritage charm."},{id:t+10,title:"Suburban House",location:"Faisalabad",type:"house",price:65e5,area:"2200 sqft",beds:4,baths:3,img:"./images/suburban.webp",desc:"Peaceful suburb home."},{id:t+11,title:"Commercial Shop",location:"Anarkali, Lahore",type:"shop",price:42e5,area:"400 sqft",beds:0,baths:1,img:"./images/commerical.jpeg",desc:"Shop in busy marketplace."},{id:t+12,title:"Riverside Plot",location:"Multan",type:"land",price:52e5,area:"7000 sqft",img:"./images/riverside.jpg",desc:"Plot with river accessibility."}])}}(),document.getElementById("profileBtn").addEventListener("click",()=>{var e=getCurr();if(e){var t=`
    <h2>Profile</h2>
    <div style="margin-top:8px">
      <p><strong>${escapeHtml(e.name)}</strong><br>${escapeHtml(e.email)}</p>
      <div style="display:flex;gap:8px;margin-top:8px">
        <button class="btn" onclick="closeModal('authModal')">Close</button>
        <button class="btn" onclick="doLogout()">Logout</button>
      </div>
    </div>
  `;document.getElementById("authTitle").textContent="Profile",document.getElementById("authForms").innerHTML=t,openModal("authModal")}}),document.getElementById("year").textContent=new Date().getFullYear(),document.getElementById("loginBtn").addEventListener("click",()=>openAuth("login")),document.getElementById("signupBtn").addEventListener("click",()=>openAuth("signup")),updateAuthUI(),applyFilters(),updateCartUI();