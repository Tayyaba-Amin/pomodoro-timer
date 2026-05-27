# 1. How to run

1. Download or clone the repository

2. Open the project folder in VS Code

3. Run using the Live Server extension

Alternatively, open `index.html` directly in a browser.

No additional installation is required.

# 2. Stack & design choices

I used vanilla HTML, CSS, and JavaScript because the project requirements fit well with a lightweight frontend approach and it allowed me to focus on interaction quality and responsive design without introducing unnecessary complexity.

Design decisions:

1. Large central timer display  
I made the timer very large so users can quickly read the remaining time from a distance or at a glance.

2. Dynamic visual states  
The app changes background colors between focus and break modes to make the current session state immediately recognizable.

# 3. Responsive & accessibility

On mobile screens around 360px wide, the controls stack vertically and the timer text scales down for readability. On larger screens, the layout stays centered with more spacing.

Accessibility consideration handled:
I used high-contrast buttons and clear focusable controls for better usability.

Accessibility consideration skipped:
I did not implement screen-reader live announcements for timer updates due to time limitations.

# 4. AI usage

I used ChatGPT for guidance on Pomodoro timer logic, localStorage handling, and UI improvement ideas.

One change I made to the AI-generated output was redesigning the button styling and improving color contrast so the controls matched the dark background better and became more visually accessible.

# 5. Honest gap

One area that could be improved is adding smoother animations and more advanced accessibility support such as screen-reader announcements and keyboard shortcuts. With more time, I would also improve the sound notification system and add customizable themes.
