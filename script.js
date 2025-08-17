    function calculateDays(event) {
      event.preventDefault(); 

      let input = document.getElementById("birthday").value.trim();
      let parts = input.split("-");

      let errorEl = document.getElementById("error");
      let resultEl = document.getElementById("result");
      let extraEl = document.getElementById("extra");

      errorEl.innerText = "";
      resultEl.innerText = "";
      extraEl.innerText = "";

      if (parts.length !== 3) {
        errorEl.innerText = "❌ Please enter in dd-mm-yyyy format.";
        return;
      }

      let day = parseInt(parts[0]);
      let month = parseInt(parts[1]);
      let year = parseInt(parts[2]);

      let testDate = new Date(year, month - 1, day);

      if (
        testDate.getFullYear() !== year ||
        testDate.getMonth() !== month - 1 ||
        testDate.getDate() !== day
      ) {
        errorEl.innerText = "❌ Invalid date entered!";
        return;
      }

      let today = new Date();
      today.setHours(0,0,0,0); // midnight fix

      let nextBirthday = new Date(today.getFullYear(), month - 1, day);

      // if already passed, go to next year
      if (nextBirthday < today) {
        nextBirthday.setFullYear(today.getFullYear() + 1);
      }

      let diff = nextBirthday - today;
      let remainingDays = Math.round(diff / (1000 * 60 * 60 * 24));

      let ageTurning = nextBirthday.getFullYear() - year;

      if (remainingDays === 0) {
        resultEl.innerText = "🎉 Happy Birthday!";
        extraEl.innerText = `You turn ${ageTurning} today.`;
      } else {
        resultEl.innerText = `⏳ ${remainingDays} day(s) left until your birthday.`;
        extraEl.innerText = `You will turn ${ageTurning} on ${nextBirthday.toDateString()}.`;
      }
    }