const api = process.env.OPENAI_API_KEY;
const inp = document.getElementById('inp')
const images = document.querySelector('.images')

const getImage = async () => {
try {
const methods = {
method: "POST",
headers: {
"Content-Type": "application/json",
"Authorization": `Bearer ${api}`
},
body: JSON.stringify({
"prompt": inp.value,
"n": 3,
"size": "1024x1024"
})
};

const res = await fetch("https://api.openai.com/v1/images/generations", methods);
const data = await res.json();

const listImages = data.data;
if (!listImages || !Array.isArray(listImages)) {
showMessage("لم يتم استرجاع أي صور. تحقق من المفتاح أو حد الفوترة.", "error");
images.innerHTML = '';
return;
}

images.innerHTML = '';
listImages.map(photo => {
const container = document.createElement("div");
images.append(container);
const img = document.createElement("img");
container.append(img);
img.src = photo.url;
});

showMessage("تم تحميل الصور بنجاح!", "success");

} catch (error) {
console.error(error);
showMessage("حدث خطأ أثناء جلب الصور.", "error");
}
};

function showMessage(text, type = "info") {
const messagesContainer = document.getElementById("messages");
const msg = document.createElement("div");
msg.className = `message ${type}`;

// أيقونات لكل نوع
let icon = "";
switch(type) {
case "success": icon = "✔"; break;
case "error": icon = "✖"; break;
case "info": icon = "ℹ"; break;
}

msg.innerHTML = `<i>${icon}</i><span>${text}</span>`;
messagesContainer.appendChild(msg);

// إزالة الرسالة بعد 5 ثواني
setTimeout(() => {
messagesContainer.removeChild(msg);
}, 5000);
}


