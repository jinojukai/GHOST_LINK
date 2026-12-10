(() => {
  const config = window.GHOST_LINK_CONFIG || {};
  const params = new URLSearchParams(window.location.search);
  const rawTarget = params.get("url");
  const panelTitle = document.getElementById("panel-title");
  const preview = document.getElementById("destination-preview");
  const hint = document.getElementById("mode-hint");
  const continueBtn = document.getElementById("continue-btn");
  const gatewayMode = document.getElementById("gateway-mode");
  const builderMode = document.getElementById("builder-mode");
  const footerStatus = document.getElementById("footer-status");
  const input = document.getElementById("destination-input");
  const result = document.getElementById("result-box");
  const resultUrl = document.getElementById("result-url");
  const openLink = document.getElementById("open-link");
  let generatedUrl = "";

  function safeHttpsUrl(value) {
    try {
      const url = new URL(value);
      if (url.protocol !== "https:" || !url.hostname || url.username || url.password) return null;
      return url;
    } catch (_) { return null; }
  }

  function makeQuickLink(target) {
    if (!config.providerBase || !config.apiId) throw new Error("Thiếu cấu hình VuotNhanh.");
    const endpoint = new URL(config.providerBase);
    endpoint.searchParams.set("api", config.apiId);
    endpoint.searchParams.set("url", target);
    return endpoint.toString();
  }

  if (rawTarget !== null) {
    const target = safeHttpsUrl(rawTarget);
    if (!target) {
      panelTitle.textContent = "LIÊN KẾT KHÔNG HỢP LỆ";
      preview.textContent = "Không thể sử dụng liên kết này.";
      hint.textContent = "Chỉ chấp nhận URL HTTPS hợp lệ. Hãy quay lại GHOST HUB và thử lại.";
      footerStatus.textContent = "LINK STATUS: INVALID";
    } else {
      preview.textContent = target.href;
      hint.textContent = "Đang tự động chuyển bạn đến VuotNhanh. Nếu trình duyệt không tự chuyển, hãy dùng nút bên dưới.";
      continueBtn.disabled = false;
      const quickLink = makeQuickLink(target.href);
      continueBtn.addEventListener("click", () => {
        window.location.assign(quickLink);
      });
      footerStatus.textContent = "LINK STATUS: REDIRECTING";
      window.setTimeout(() => {
        window.location.replace(quickLink);
      }, 500);
    }
  } else {
    gatewayMode.hidden = true;
    builderMode.hidden = false;
    panelTitle.textContent = "TẠO LIÊN KẾT TRUNG GIAN";
    document.querySelector(".hero-copy").textContent = "Tạo Quick Link VuotNhanh cho từng URL tải game. Sau đó gắn link được tạo vào nút tải tương ứng trong GHOST HUB.";
    document.getElementById("generate-btn").addEventListener("click", () => {
      const target = safeHttpsUrl(input.value.trim());
      if (!target) {
        input.setCustomValidity("Hãy nhập một URL HTTPS hợp lệ.");
        input.reportValidity();
        return;
      }
      input.setCustomValidity("");
      try {
        generatedUrl = makeQuickLink(target.href);
        resultUrl.textContent = generatedUrl;
        openLink.href = generatedUrl;
        result.hidden = false;
        footerStatus.textContent = "LINK STATUS: GENERATED";
      } catch (error) {
        result.hidden = false;
        resultUrl.textContent = error.message;
      }
    });
    input.addEventListener("input", () => input.setCustomValidity(""));
    document.getElementById("copy-btn").addEventListener("click", async (event) => {
      if (!generatedUrl) return;
      const button = event.currentTarget;
      try {
        await navigator.clipboard.writeText(generatedUrl);
        button.textContent = "ĐÃ SAO CHÉP";
      } catch (_) {
        button.textContent = "KHÔNG THỂ SAO CHÉP";
      }
      window.setTimeout(() => { button.textContent = "SAO CHÉP"; }, 1800);
    });
  }
})();