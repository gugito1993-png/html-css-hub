(() => {
  function normalizeCode(value) {
    return String(value)
      .trim()
      .replace(/\s+/g, " ")
      .replace(/>\s+/g, ">")
      .replace(/\s+</g, "<")
      .toLowerCase();
  }

  function validateQuizAnswer(question, answer) {
    if (question.type === "code-fill") {
      return normalizeCode(answer) === normalizeCode(question.expected);
    }

    if (question.type !== "mcq" && question.type !== "find-error") return false;

    const answerIndex = typeof answer === "number"
      ? answer
      : typeof answer === "string" && answer.trim() !== ""
        ? Number(answer)
        : Number.NaN;
    return Number.isInteger(answerIndex) &&
      Number.isInteger(question.correctAnswer) &&
      answerIndex === question.correctAnswer;
  }

  function validatePractice(markup, checks) {
    const parsedDocument = new DOMParser().parseFromString(String(markup), "text/html");
    const results = checks.map((check) => {
      let passed = false;

      if (check.type === "doctype") {
        const doctype = parsedDocument.doctype;
        passed = Boolean(
          doctype &&
          doctype.name.toLowerCase() === check.expected.toLowerCase() &&
          !doctype.publicId &&
          !doctype.systemId,
        );
      } else if (check.type === "label-for") {
        const label = parsedDocument.querySelector(check.labelSelector);
        const control = parsedDocument.querySelector(check.controlSelector);
        passed = Boolean(label && control && label.htmlFor && label.htmlFor === control.id);
      } else {
        const element = parsedDocument.querySelector(check.selector);
        if (check.type === "element") {
          passed = Boolean(element);
        } else if (check.type === "text") {
          passed = Boolean(element && (!check.nonEmpty || element.textContent.trim().length > 0));
        } else if (check.type === "attribute") {
          const value = element?.getAttribute(check.attribute);
          passed = Boolean(element && value !== null);
          if (passed && check.nonEmpty) passed = value.trim().length > 0;
          if (passed && check.equals !== undefined) passed = value === check.equals;
          if (passed && check.includes !== undefined) passed = value.split(/\s+/).includes(check.includes);
        }
      }

      return { label: check.label, hint: check.hint, passed };
    });

    return {
      passed: results.every((result) => result.passed),
      results,
    };
  }

  window.ArcadeValidators = { validateQuizAnswer, validatePractice };
})();
