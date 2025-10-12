# Technical Assessment - Senior Test Analyst

## Instructions
- As part of our hiring process, we require you to complete a technical assessment.
- This assessment requires the completion of 4 different tasks given below. 
- Please go through the provided repository's README, fork the repository, and then when you're done, please send me a link to your completed GitHub project.
- Please complete all the tasks and send it to me.
_Good luck, have fun and I'm looking forward to seeing the output._

## Task #1
### Using Cypress, write a front end automated script, targeting https://www.harveynorman.com.au where you:

  - Go to https://www.harveynorman.com.au/google-nest-cam-outdoor-indoor-battery-1-pack.html
  - Add the product to cart
  - Validate that it is in your shopping cart
  - Select a delivery method and validate the total on cart page

**Additional items:**
This should include any checks along the way that you deem necessary.

**Required Output:**
Once complete, commit your tests, along with any instructions and create a Pull request for it back to this repo. If you are unable to run the test due to security issues accessing the page via cypress, then i am more keen to see your thought process in the script.

### ANSWERS AND/OR INSTRUCRTIONS:
1. Pull Request and commit in https://github.com/c-deepti/sta-tech-assessment/pull/2/commits/b144b5efc3f0d567345eeddf60c453f54aa8af26

Note: I was unable to run the code in the website itself due to security issue specifically the recaptcha.

## Task #2
### Go to the page - https://www.harveynorman.com.au/dyson-gen5detecttm-absolute-stick-vacuum.html and answer the following questions

  1. Identify the request that returns stores when you do stock check for the postcode - 2020
  2. Name the request method for the above request.
  3. State whether the following statement is True or False
     
      `The number of stores displayed to the customer on the website is equal to the number of stores returned in the response of the request`
  
**Required Output:**
Please try to attempt all the questions in Task 2.

### ANSWERS:
1. Request that returns stores when you do stock check for postcode 2020 - https://www.harveynorman.com.au/svc/sfapi/storeListAndDeliveryCost
2. Request method used - GET method
3. Number of stores to the customer on website is equal to the number of stores returned - FALSE. API Response returned a list of 10 stores, UI only showed 7 stores.

## Task #3
### Go to the page - https://www.harveynorman.com.au/customer/account/create/

You are assigned the task of validating a customer registration form given above. The form includes the following fields with specific requirements:

  1. First Name: Required, must be between 3-10 characters.
  2. Last Name: Required, must be between 3-10 characters.
  3. Email: Required, must be in a valid email format.
  4. Password: Required, must be at least 8 characters, including one uppercase letter, one lowercase letter, one number, and one special character.
  5. Confirm Password: Required, must be same as password.
  6. Terms and Conditions must be accepted before the form submission.
     
**Required Output:**
Write down all possible test cases you would consider for validating this form.

### ANSWERS:
**1. First Name Validation**

| Test Case ID & Description | Test Data/Input | Expected Result
|----------------------------|-----------------|---------------------------------
| FN_01: First Name Field is not populated/empty. | "" | Failed. Field is highlighted in red and displays an error message "This is a required field."
| FN_02: First Name Field is populated with only blankspace/s. | "    " | Failed. Field is highlighted in red and displays an error message "This is a required field."
| FN_03: First Name Field is populated with special characters. | Le@n | Passed, if confirmed to be allowed. Else, failed.
| FN_04: First Name Field is populated with alphanumeric characters. | Leen01 | Passed, if confirmed to be allowed. Else, failed.
| FN_05: First Name Field is populated with less than 3 characters. | Ly | Failed. Should display an error message ie. "First Name cannot be less than 3 characters."
| FN_06: First Name Field is populated with exactly 3 characters. | Lee | Pass
| FN_07: First Name Field is populated with exactly 10 characters. | Leen Nette | Pass
| FN_08: First Name Field is populated with more than 3 characters but less than 10 characters.| Leen | Pass 
| FN_09: First Name Field is populated with more than 10 characters.| Leennette Kathleen | Failed. Should display an error message ie. "First name cannot exceed 10 characters."

**2. Last Name Validation**

| Test Case ID & Description | Test Data/Input | Expected Result
|----------------------------|-----------------|---------------------------------
| LN_01: Last Name Field is not populated/empty. | "" | Failed. Field is highlighted in red and displays an error message "This is a required field."
| LN_02: Last Name Field is populated with only blankspace/s. | "    " | Failed. Field is highlighted in red and displays an error message "This is a required field."
| LN_03: Last Name Field is populated with special characters. | T@n | Passed, if confirmed to be allowed. Else, failed.
| LN_04: Last Name Field is populated with alphanumeric characters. | Tan 2 | Passed, if confirmed to be allowed. Else, failed.
| LN_05: Last Name Field is populated with less than 3 characters. | Sy | Failed. Should display an error message ie. "Last Name should not be less than 3 characters."
| LN_06: Last Name Field is populated with exactly 3 characters. | Tan | Pass
| FN_07: First Name Field is populated with exactly 10 characters. | Tanxxxyyyy | Pass
| LN_08: Last Name Field is populated with more than the 3 characters but less than 10 characters.| Taann | Pass 
| LN_09: Last Name Field is populated with more than 10 characters.| Tanxxxxxxxxyyyyyy  | Failed. Should display an error message ie. "Last name cannot exceed 10 characters."


**3. Email Validation**

| Test Case ID & Description | Test Data/Input | Expected Result
|----------------------------|-----------------|---------------------------------
| EA_01: Email Field is not populated/empty. | "" | Failed. Field is highlighted in red and displays an error message "This is a required field."
| EA_02: Email Field is populated with only blankspace/s. | "    " | Failed. Should display an error message ie. "Last name cannot consist of only blank spaces."
| EA_03: Email Field is populated with missing domain. | leen@ |  Failed. Field is highlighted in red and displays an error message "Please enter a valid email address (Ex: johndoe@domain.com)."
| EA_04: Email Field is populated with missing username. | @gmail.com |  Failed. Field is highlighted in red and displays an error message "Please enter a valid email address (Ex: johndoe@domain.com)."
| EA_05: Email Field is populated with missing "@" | leen.gmail.com |  Failed. Field is highlighted in red and displays an error message "Please enter a valid email address (Ex: johndoe@domain.com)."
| EA_06: Email Field is populated with valid email. | leen@gmail.com |  Pass
| EA_07: Email Field is populated with valid email and has numeric numbers. | leen01@gmail.com | Pass
| EA_08: Email Field is populated with valid email and has special characters. | leen01$$@gmail.com | Pass, if confirmed to be allowed. Else, failed.

**4. Password Validation**

| Test Case ID & Description | Test Data/Input | Expected Result
|----------------------------|-----------------|---------------------------------
| PW_01: Password Field is not populated/empty. | "" | Failed. Field is highlighted in red and displays an error message "This is a required field."
| PW_02: Password Field is populated with less than 8 characters and includes at least one uppercase letter, one lowercase letter, one number and one special character. | "Ab1@" | Failed. Field is highlighted in red and displays an error message "Minimum length of this field must be equal or greater than 8 symbols. Leading and trailing spaces will be ignored."
| PW_03: Password Field is populated with exactly 8 characters and includes at least one uppercase letter, one lowercase letter, one number and one special character. | "ABcde12@" | Pass
| PW_04: Password Field is populated with exactly 8 characters but does not include at least one uppercase letter. | "abc012!@" | Failed
| PW_05: Password Field is populated with exactly 8 characters but does not include at least one lower letter. | "ABC012!@" | Failed
| PW_06: Password Field is populated with exactly 8 characters but does not include at least one number. | "ABCdef!@" | Failed
| PW_07: Password Field is populated with exactly 8 characters but does not include at least one special character. | "ABCdef12" | Failed
| PW_08: Password Field is populated with more than 8 characters and includes at least one uppercase letter, one lowercase letter, one number and one special character. | "ABcde123@$" | Pass
| PW_09: Password Field is populated with more than 8 characters but does not include at least one uppercase letter. | "abcd012!@" | Failed
| PW_10: Password Field is populated with more than 8 characters but does not include at least one lower letter. | "ABCD012!@" | Failed
| PW_11: Password Field is populated with more than 8 characters but does not include at least one number. | "ABCdefg!@" | Failed
| PW_12: Password Field is populated with more than 8 characters but does not include at least one special character. | "ABCdefg12" | Failed

**5. Confirm Password Validation**

| Test Case ID & Description | Test Data/Input | Expected Result
|----------------------------|-----------------|---------------------------------
| CPW_01: Confirm Password Field is not populated/empty. | "" | Failed. Field is highlighted in red and displays an error message "This is a required field."
| CPW_02: Confirm Password Field is populated with the same password. | "ABcde123@$" | Pass
| CPW_02: Confirm Password Field is populated with different password. | "Bcde123@$" | Failed

**6. Terms & Conditions Validation**

| Test Case ID & Description | Test Data/Input | Expected Result
|----------------------------|-----------------|---------------------------------
| TC_01: Terms & Conditions checkbox is unchecked. | Unchecked | Failed. Displays an error message "Please accept our Terms & Conditions."
| TC_01: Terms & Conditions checkbox is checked. | checked | Pass

**6. Submission Validation**

| Test Case ID & Description | Expected Result
|----------------------------|--------------------------------
| SU_01: All fields are populated with valid values, Terms & Conditions is checked | Pass. Form is successfully submitted. Account is created and user can login successfully. All valid data inputs are reflected correctly in the database.
| SU_02: All fields are populated with valid values, Terms & Conditions is unchecked | Failed. Form is not successfully submitted. Account is not created. No data created in the database.
| SU_03: One field is populated with invalid values, Terms & Conditions is checked | Failed. Form is not successfully submitted. Account is not created. No data created in the database.
| SU_04: One field is populated with invalid values, Terms & Conditions is checked | Failed. Form is not successfully submitted. Account is not created. No data created in the database.
| SU_05: One field is empty, Terms & Conditions is checked | Failed. Form is not successfully submitted. Account is not created. No data created in the database.
| SU_06: All fields are empty or all has invalid values, Terms & Conditions is checked | Failed. Form is not successfully submitted. Account is not created. No data created in the database.

## Task #4
### Analyze the performance of the product listing page using browser DevTools or Lighthouse.

**Instructions:**
1. Navigate to the category page - https://www.harveynorman.com.au/computers-tablets/computers/laptops.
2. Use Chrome DevTools or Lighthouse to measure page load time, render-blocking resources, and Core Web Vitals.
3. Identify any performance bottlenecks, including large image files or unnecessary scripts.
4. Suggest optimizations to improve page performance.

**Required Output:**
Screenshots or JSON report from Lighthouse.
Brief explanation of findings and optimization suggestions.

### ANSWERS:


**Performance Bottlenecks**

**1. Large Image Files**

Issue: There are multiple images that are larger than its displayed dimensions. Eg. As loaded from Imgix 

Some large file images:
- https://hnau.imgix.net/media/catalog/product/a/c/acer-aspire-7-a715-59g-non-fingerprint-with-backlit-on-wp-black-01_1.jpg?auto=format%2Ccompress&ar=1%3A1&trim=color&trimtol=10&fit=fill&fill=solid&fill-color=ffffff&q=70&dpr=1.1&w=435&h=435
- https://hnau.imgix.net/media/catalog/product/n/x/nx.j2ssa.002-aspire-lite-16-1.jpg?auto=format%2Ccompress&ar=1%3A1&trim=color&trimtol=10&fit=fill&fill=solid&fill-color=ffffff&q=70&dpr=1.1&w=435&h=435
- https://hnau.imgix.net/media/catalog/product/a/c/acer-aspire-go-14-ag14-71m-non-fingerprint-with-backlit-on-wp-steel-gray-01-custom.jpg?auto=format%2Ccompress&ar=1%3A1&trim=color&trimtol=10&fit=fill&fill=solid&fill-color=ffffff&q=70&dpr=1.1&w=435&h=435

Suggested Optimization: Use responsive image size

**2. Unnecessary Third Party Scripts**

Issue: Unnecessary Third Party Scripts are being called such as Freshchat, Fullstory

Suggested Optimization: Defer non critical scripts that are not needed at initial render

**3. Render-Blocking Resources**

Issue: Some CSS and JS files are blocking the page's initial render which delays LCP.

Suggested Optimization: Reduce render-blocking resources by moving non-critical CSS files to load asynchronously. Defer non-essential JS files until after LCP.

**4. Inefficient caching**

Issue: Assets like "cache-control:no-store" prevents the use of back/forward cache which can speed up these return navigations.

Suggested Optimization: Avoiding no-store headers for static assets

**Core Web Vitals Conclusions:**
1. Overall Core Web Vitals are in "good" range. The page visually loads fast from the LCP and FCP.
2. Speed Index and Total Blocking Time indicate that there are too many blocking scripts and long-main thread tasks.
3. Layout Visibility is good.

    