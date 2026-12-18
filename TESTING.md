# Manual test checklist

Run these checks after each release in Chrome and Firefox, on desktop and mobile.

- [ ] Focus timer starts, pauses, resumes and resets.
- [ ] Changing focus minutes updates the timer; invalid values revert to 25.
- [ ] The 5-minute break button switches to a break timer.
- [ ] Grade calculator handles normal values and rejects negative, missing, and excessive marks.
- [ ] CGPA converter handles 0, 10, custom multipliers and invalid inputs.
- [ ] Exam countdown displays future, current and past dates correctly.
- [ ] Exam countdown persists after refresh on the same browser.
- [ ] Tasks can be added, checked, removed and cleared.
- [ ] Tasks persist after refresh on the same browser.
- [ ] All buttons and fields are reachable using only a keyboard.
- [ ] The layout works at 320px and wider, without horizontal overflow.
- [ ] No errors appear in the browser console.

Automated tests are not yet configured. A checked box should reflect a test actually performed, not an assumption.
