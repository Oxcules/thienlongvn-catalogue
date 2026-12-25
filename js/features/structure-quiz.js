/**
 * Kiểm tra nhanh trên trang structure.html. Câu hỏi: js/data/structure-quiz.js.
 * Dùng: TL.StructureQuiz.open(showDialog) – showDialog(selector, html) do trang cung cấp.
 */
(function (TL) {
  "use strict";

  const { $, $$ } = TL.utils;
  const { bi } = TL;
  const { byId } = TL.StructureView;
  const SELECTOR = "#st-quiz";

  function open(showDialog) {
    const questions = TL.STRUCTURE_QUIZ;
    let index = 0;
    let score = 0;

    function showQuestion() {
      const item = questions[index];
      showDialog(
        SELECTOR,
        `<h2>${bi(["Quick quiz", "Kiểm tra nhanh"])}</h2>
         <p class="st-note">${index + 1} / ${questions.length}</p>
         <p class="st-lead">${bi(item.q)}</p>
         <div class="st-quiz">${item.options
           .map((id) => `<button type="button" class="st-btn" data-answer="${id}">${bi(byId.get(id).name)}</button>`)
           .join("")}</div>
         <div class="st-quiz__result" aria-live="polite"></div>`,
      );
      $$(`${SELECTOR} [data-answer]`).forEach((b) => b.addEventListener("click", () => answer(item, b)));
    }

    function answer(item, picked) {
      const right = picked.dataset.answer === item.answer;
      const [en, vi] = byId.get(item.answer).name;
      if (right) score += 1;
      $$(`${SELECTOR} [data-answer]`).forEach((b) => {
        b.disabled = true;
        if (b.dataset.answer === item.answer) b.classList.add("is-right");
        else if (b === picked) b.classList.add("is-wrong");
      });
      const last = index === questions.length - 1;
      $(`${SELECTOR} .st-quiz__result`).innerHTML = `
        <p><b>${bi(right ? ["Correct.", "Đúng."] : [`Not quite. The answer is ${en}.`, `Chưa đúng, đáp án là ${vi}.`])}</b></p>
        <p>${bi(item.why)}</p>
        <button type="button" class="st-btn st-btn--main">${bi(last ? ["See result", "Xem kết quả"] : ["Next question", "Câu tiếp"])}</button>`;
      const next = $(`${SELECTOR} .st-quiz__result button`);
      next.addEventListener("click", () => {
        index += 1;
        if (last) showScore();
        else showQuestion();
      });
      next.focus();
    }

    function showScore() {
      showDialog(
        SELECTOR,
        `<h2>${bi(["Result", "Kết quả"])}</h2>
         <p class="st-lead">${bi([`${score} of ${questions.length} correct`, `Đúng ${score} trên ${questions.length} câu`])}</p>
         <button type="button" class="st-btn st-btn--main" data-quiz>${bi(["Try again", "Làm lại"])}</button>`,
      );
    }

    showQuestion();
  }

  TL.StructureQuiz = { open };
})(window.TL);
