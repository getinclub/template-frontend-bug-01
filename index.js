// CHALLENGE: There is a bug in the filterActiveUsers function.
// It is supposed to return ONLY users where isActive is true.
// But currently, it returns all users because of a typo in the filter logic.
// Fix the bug so the tests pass!

function filterActiveUsers(users) {
  // BUG: using assignment '=' instead of equality '==='
  // Change `user.isActive = true` to `user.isActive === true` or just `user.isActive`
  return users.filter(user => user.isActive = true);
}

module.exports = { filterActiveUsers };
