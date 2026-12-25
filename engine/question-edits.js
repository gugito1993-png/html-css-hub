(() => {
  function applyQuestionEdit(question, original, edit = {}) {
    const originalValues = JSON.parse(JSON.stringify(original));
    const editedValues = JSON.parse(JSON.stringify(edit));
    Object.keys(question).forEach((key) => delete question[key]);
    Object.assign(question, originalValues, editedValues);
    return question;
  }

  window.ArcadeQuestionEdits = { applyQuestionEdit };
})();
