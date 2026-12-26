Task 1: script.js - remove slider and contact handlers while preserving navigation

## Acceptance criteria verification

### Command 1: `node --check script.js`
```
$ node --check script.js
exit: 0
```
Verdict: PASS

### Command 2: `! grep -nE 'setupSkillSliders|setupContactForm|skill-slider|contacto-form' script.js` (no matches)
```
$ ! grep -nE 'setupSkillSliders|setupContactForm|skill-slider|contacto-form' script.js
exit: 0
```
Verdict: PASS (no matches found)

### Command 3: `test "$(grep -c '^  function setup' script.js)" -eq 4` and the four names are setupMobileNav, setupSmoothScroll, setupActiveNavHighlight, setupReducedMotionClass
```
$ grep -c '^  function setup' script.js
4
```
The 4 function declarations are:
- setupMobileNav (line 17)
- setupSmoothScroll (line 54)
- setupActiveNavHighlight (line 82)
- setupReducedMotionClass (line 131)
Verdict: PASS

### Command 4: `test "$(grep -cE '^    setup[A-Za-z]+\(\);$' script.js)" -eq 4`
```
$ grep -cE '^    setup[A-Za-z]+\(\);$' script.js
4
```
The 4 init calls are:
- setupMobileNav()
- setupSmoothScroll()
- setupActiveNavHighlight()
- setupReducedMotionClass()
Verdict: PASS

### Manual verification: deleted identifiers must each exit 1
```
$ grep -n 'setupSkillSliders' script.js; echo "exit: $?"
exit: 1
$ grep -n 'setupContactForm' script.js; echo "exit: $?"
exit: 1
$ grep -n 'skill-slider' script.js; echo "exit: $?"
exit: 1
$ grep -n 'contacto-form' script.js; echo "exit: $?"
exit: 1
```
Verdict: PASS (all deleted identifiers have no matches)

## Summary
All acceptance criteria pass. The script.js file:
- Passes `node --check` (exit 0)
- Contains no references to `setupSkillSliders`, `setupContactForm`, `skill-slider`, or `contacto-form`
- Has exactly 4 `function setup` declarations: setupMobileNav, setupSmoothScroll, setupActiveNavHighlight, setupReducedMotionClass
- Has exactly 4 `setup...();` calls in init()
- All navigation-preserving functions (setupMobileNav, setupSmoothScroll, setupActiveNavHighlight, setupReducedMotionClass) are byte-for-byte unchanged