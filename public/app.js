"use strict";
const endpoint = document.querySelector("#endpoint");
const getButton = document.querySelector("#send-get");
const postButton = document.querySelector("#send-post");
const itemName = document.querySelector("#item-name");
const badge = document.querySelector("#badge");
const statusText = document.querySelector("#status-text");
const responseBody = document.querySelector("#response-body");
const requestInfo = document.querySelector("#request-info");

function showResult(status, payload, ok, extra = "") {
  badge.textContent = String(status);
  badge.className = "badge " + (ok ? "ok" : "error");
  statusText.textContent = ok ? "Запрос выполнен" : "Ошибка HTTP или сети";
  responseBody.textContent =
    typeof payload === "string" ? payload : JSON.stringify(payload, null, 2);
  requestInfo.textContent = extra;
}


function setLoading(loading) {
  getButton.disabled = loading;
  postButton.disabled = loading;
  if (loading) {
    statusText.textContent = "Загрузка…";
  }
}

getButton.addEventListener("click", async () => {

  try {
    setLoading(true);
    const response = await fetch(endpoint.value);
    const info =
      "status: " + response.status +
      ", ok: " + response.ok +
      ", redirected: " + response.redirected +
      (response.redirected
        ? ", итоговый URL: " + response.url
        : "");
    if (response.status === 204) {
      showResult(response.status, "Тело ответа отсутствует (204)", response.ok, info);
      return;
    }

    const payload = await response.json();
    showResult(response.status, payload, response.ok, info);
  } catch (error) {
    showResult("—", "Ошибка сети: " + error.message, false, "");
  } finally {
    setLoading(false);
  }
});

postButton.addEventListener("click", async () => {
  try {
    setLoading(true);
    const response = await fetch("/api/items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: itemName.value }),
    });

    const info = "status: " + response.status + ", ok: " + response.ok;

    if (response.status === 204) {
      showResult(response.status, "Тело ответа отсутствует (204)", response.ok, info);
      return;
    }

    const payload = await response.json();
    showResult(response.status, payload, response.ok, info);
  } catch (error) {
    showResult("—", "Ошибка сети: " + error.message, false, "");
  } finally {
    setLoading(false);
  }
});
