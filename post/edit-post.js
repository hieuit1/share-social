// CONFIG (hardcode)
const SOCIAL_CONFIG = {
  X: {
    appId: "X_APP_ID_123",
    secret: "X_SECRET_456",
  },
  LinkedIn: {
    appId: "LINKEDIN_APP_ID_789",
    secret: "LINKEDIN_SECRET_000",
  },
};

// Fake network delay
function simulateNetwork(label) {
  return new Promise((res) => {
    console.log("⏳ " + label);
    setTimeout(res, 800 + Math.random() * 800);
  });
}

// Fake post function

async function fakePost(platform, content) {
  const config = SOCIAL_CONFIG[platform];

  if (!config?.appId || !config?.secret) {
    throw `${platform}: Thiếu App ID / Secret`;
  }

  console.log(`\n [${platform}] Connecting with AppID: ${config.appId}`);

  await simulateNetwork(`[${platform}] Authenticating`);
  await simulateNetwork(`[${platform}] Preparing content`);
  await simulateNetwork(`[${platform}] Uploading`);

  console.log(`📡 [${platform}] Calling API...`);

  await simulateNetwork(`[${platform}] Publishing`);

  return {
    platform,
    success: true,
  };
}

// (OPTION) mở share thật
function openRealShare(platform, content) {
  if (platform === "X") {
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(content)}`;
    window.open(url, "_blank");
  }

  if (platform === "LinkedIn") {
    const url = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent("https://your-site.com")}`;
    window.open(url, "_blank");
  }
}

// Main handler
async function handleSocialShare() {
  const shareX = document.getElementById("shareX")?.checked;
  const shareLinkedin = document.getElementById("shareLinkedin")?.checked;

  const content = "Nội dung bài viết của bạn";
  const urlToShare = "https://your-site.com"; // link bài viết

  if (!shareX && !shareLinkedin) {
    alert("Vui lòng chọn ít nhất 1 mạng xã hội!");
    return;
  }

  // 👉 mở X
  if (shareX) {
    const xUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(content)}`;
    window.open(xUrl, "_blank");
  }

  // 👉 mở LinkedIn
  if (shareLinkedin) {
    const linkedinUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(urlToShare)}`;
    window.open(linkedinUrl, "_blank");
  }

  // đóng modal
  document.getElementById("socialModal").classList.add("hidden");
}

//  Bind button

document.addEventListener("DOMContentLoaded", () => {
  // nút mở modal
  const updateBtn = document.getElementById("updatePostBtn");
  if (updateBtn) {
    updateBtn.onclick = () => {
      document.getElementById("socialModal").classList.remove("hidden");
    };
  }

  // nút đóng modal
  const cancelBtn = document.getElementById("cancelShare");
  if (cancelBtn) {
    cancelBtn.onclick = () => {
      document.getElementById("socialModal").classList.add("hidden");
    };
  }

  // nút confirm
  const confirmBtn = document.getElementById("confirmShare");
  if (confirmBtn) {
    confirmBtn.onclick = handleSocialShare;
  }
  const addBtn = document.getElementById("addMediaBtn");
  const input = document.getElementById("mediaInput");
  const mainPreview = document.getElementById("mainPreview");
  const thumbRow = document.getElementById("thumbRow");

  let mediaList = [];

  // mở file picker
  addBtn.onclick = () => input.click();

  // chọn file
  input.onchange = () => {
    const files = Array.from(input.files);

    files.forEach((file) => {
      const url = URL.createObjectURL(file);

      const media = {
        url,
        type: file.type,
      };

      mediaList.push(media);
      renderThumbnail(media);

      // set ảnh đầu làm preview
      if (mediaList.length === 1) {
        setMainPreview(media);
      }
    });
  };

  // hiển thị ảnh/video lớn
  function setMainPreview(media) {
    mainPreview.innerHTML = "";

    if (media.type.startsWith("image/")) {
      const img = document.createElement("img");
      img.src = media.url;
      img.style.width = "100%";
      img.style.borderRadius = "8px";
      mainPreview.appendChild(img);
    } else {
      const video = document.createElement("video");
      video.src = media.url;
      video.controls = true;
      video.style.width = "100%";
      video.style.borderRadius = "8px";
      mainPreview.appendChild(video);
    }
  }

  // render thumbnail nhỏ
  function renderThumbnail(media) {
    const thumb = document.createElement("div");
    thumb.className = "thumb-item";

    if (media.type.startsWith("image/")) {
      const img = document.createElement("img");
      img.src = media.url;
      thumb.appendChild(img);
    } else {
      const video = document.createElement("video");
      video.src = media.url;
      thumb.appendChild(video);
    }

    // click đổi preview
    thumb.onclick = () => setMainPreview(media);

    // chèn trước nút "+"
    thumbRow.insertBefore(thumb, addBtn);
  }
});
