import Logo from "./Logo.svg"
import Background from "./Background.png"
import gridBackground from "./gridBackground.png"
import BackgroundDifficulty from "./BackgroundDifficulty.png"
import gridBackgroundpattern from "./gridBackgroundpattern.svg"
import instagramIcon from "./instagramIcon.svg"
import facebookIcon from "./facebookIcon.svg"
import twitterIcon from "./twitterIcon.svg"
import linkendinIcon from "./linkendinIcon.svg"
import arrowIcon from "./arrowIcon.svg"
import leetcode from "./LeetCode.png"
import GFG from "./GFG.png"
import Compiler from "./Complier.png"

export const assets = {
    Logo,
    Background,
    gridBackground,
    BackgroundDifficulty,
    gridBackgroundpattern,
    instagramIcon,
    facebookIcon,
    linkendinIcon,
    twitterIcon,
    arrowIcon,
    leetcode,
    GFG,
    Compiler
}

export const Bank = [
  // 🟢 Easy Level
  {
  id: 1,
  title: "Find Largest Element in Array",
  topic: "Array",
  pattern: "Traversal",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/kth-largest-element-in-an-array/",
    gfg: "https://www.geeksforgeeks.org/largest-element-in-array/"
  },
  order: 1
},
{
  id: 2,
  title: "Find Second Largest Element",
  topic: "Array",
  pattern: "Traversal",
  difficulty: "Easy",
  links: {
    leetcode: null,
    gfg: "https://www.geeksforgeeks.org/find-second-largest-element-array/"
  },
  order: 2
},
{
  id: 3,
  title: "Check if Array is Sorted",
  topic: "Array",
  pattern: "Traversal",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/",
    gfg: "https://www.geeksforgeeks.org/check-if-array-is-sorted/"
  },
  order: 3
},
{
  id: 4,
  title: "Count Even and Odd Elements",
  topic: "Array",
  pattern: "Traversal",
  difficulty: "Easy",
  links: { leetcode: null, gfg: null },
  order: 4
},
{
  id: 5,
  title: "Find Minimum Element",
  topic: "Array",
  pattern: "Traversal",
  difficulty: "Easy",
  links: { leetcode: null, gfg: null },
  order: 5
},
{
  id: 6,
  title: "Leaders in an Array",
  topic: "Array",
  pattern: "Traversal",
  difficulty: "Medium",
  links: {
    leetcode: null,
    gfg: "https://www.geeksforgeeks.org/leaders-in-an-array/"
  },
  order: 6
},
{
  id: 7,
  title: "Count Frequency of Elements",
  topic: "Array",
  pattern: "Traversal",
  difficulty: "Easy",
  links: { leetcode: null, gfg: null },
  order: 7
},
{
  id: 8,
  title: "Linear Search",
  topic: "Array",
  pattern: "Traversal",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/binary-search/",
    gfg: "https://www.geeksforgeeks.org/linear-search/"
  },
  order: 8
},
{
  id: 9,
  title: "Check Palindrome Array",
  topic: "Array",
  pattern: "Traversal",
  difficulty: "Easy",
  links: { leetcode: null, gfg: null },
  order: 9
},
{
  id: 10,
  title: "Count Maximum Consecutive Ones",
  topic: "Array",
  pattern: "Traversal",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/max-consecutive-ones/",
    gfg: null
  },
  order: 10
},
{
  id: 11,
  title: "Remove Duplicates from Sorted Array",
  topic: "Array",
  pattern: "Two Pointers",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/remove-duplicates-from-sorted-array/",
    gfg: null
  },
  order: 11
},
{
  id: 12,
  title: "Move Zeroes to End",
  topic: "Array",
  pattern: "Two Pointers",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/move-zeroes/",
    gfg: null
  },
  order: 12
},
{
  id: 13,
  title: "Two Sum (Sorted Array)",
  topic: "Array",
  pattern: "Two Pointers",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/",
    gfg: null
  },
  order: 13
},
{
  id: 14,
  title: "Reverse Array",
  topic: "Array",
  pattern: "Two Pointers",
  difficulty: "Easy",
  links: { leetcode: null, gfg: null },
  order: 14
},
{
  id: 15,
  title: "Sort Colors (DNF)",
  topic: "Array",
  pattern: "Two Pointers",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/sort-colors/",
    gfg: null
  },
  order: 15
},
{
  id: 16,
  title: "3 Sum",
  topic: "Array",
  pattern: "Two Pointers",
  difficulty: "Hard",
  links: {
    leetcode: "https://leetcode.com/problems/3sum/",
    gfg: null
  },
  order: 16
},
{
  id: 17,
  title: "Pair with Given Sum",
  topic: "Array",
  pattern: "Two Pointers",
  difficulty: "Easy",
  links: { leetcode: null, gfg: null },
  order: 17
},
{
  id: 18,
  title: "Merge Two Sorted Arrays",
  topic: "Array",
  pattern: "Two Pointers",
  difficulty: "Easy",
  links: { leetcode: null, gfg: null },
  order: 18
},
{
  id: 19,
  title: "Container With Most Water",
  topic: "Array",
  pattern: "Two Pointers",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/container-with-most-water/",
    gfg: null
  },
  order: 19
},
{
  id: 20,
  title: "Trapping Rain Water",
  topic: "Array",
  pattern: "Two Pointers",
  difficulty: "Hard",
  links: {
    leetcode: "https://leetcode.com/problems/trapping-rain-water/",
    gfg: null
  },
  order: 20
},
{
  id: 21,
  title: "Left Rotate Array by One",
  topic: "Array",
  pattern: "Rotation",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/rotate-array/",
    gfg: null
  },
  order: 21
},
{
  id: 22,
  title: "Left Rotate Array by K",
  topic: "Array",
  pattern: "Rotation",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/rotate-array/",
    gfg: null
  },
  order: 22
},
{
  id: 23,
  title: "Check Rotated Sorted Array",
  topic: "Array",
  pattern: "Rotation",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/check-if-array-is-sorted-and-rotated/",
    gfg: null
  },
  order: 23
},
{
  id: 24,
  title: "Find Pivot Index",
  topic: "Array",
  pattern: "Rotation",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/find-pivot-index/",
    gfg: null
  },
  order: 24
},
{
  id: 25,
  title: "Search in Rotated Sorted Array",
  topic: "Array",
  pattern: "Rotation",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/search-in-rotated-sorted-array/",
    gfg: null
  },
  order: 25
},
{
  id: 26,
  title: "Rotation Count in Array",
  topic: "Array",
  pattern: "Rotation",
  difficulty: "Medium",
  links: { leetcode: null, gfg: null },
  order: 26
},
{
  id: 27,
  title: "Cyclic Rotation",
  topic: "Array",
  pattern: "Rotation",
  difficulty: "Easy",
  links: { leetcode: null, gfg: null },
  order: 27
},
{
  id: 28,
  title: "Rotate Matrix by 90 Degrees",
  topic: "Array",
  pattern: "Rotation",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/rotate-image/",
    gfg: null
  },
  order: 28
},
{
  id: 29,
  title: "Minimum in Rotated Sorted Array",
  topic: "Array",
  pattern: "Rotation",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/",
    gfg: null
  },
  order: 29
},
{
  id: 30,
  title: "Max Sum Rotation",
  topic: "Array",
  pattern: "Rotation",
  difficulty: "Hard",
  links: { leetcode: null, gfg: null },
  order: 30
},
{
  id: 31,
  title: "Maximum Sum Subarray of Size K",
  topic: "Array",
  pattern: "Sliding Window",
  difficulty: "Easy",
  links: { leetcode: null, gfg: null },
  order: 31
},
{
  id: 32,
  title: "Longest Subarray with Sum K",
  topic: "Array",
  pattern: "Sliding Window",
  difficulty: "Medium",
  links: { leetcode: null, gfg: null },
  order: 32
},
{
  id: 33,
  title: "Longest Substring Without Repeating Characters",
  topic: "Array",
  pattern: "Sliding Window",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
    gfg: null
  },
  order: 33
},
{
  id: 34,
  title: "Count Subarrays with Given Sum",
  topic: "Array",
  pattern: "Sliding Window",
  difficulty: "Medium",
  links: { leetcode: null, gfg: null },
  order: 34
},
{
  id: 35,
  title: "Minimum Window Subarray",
  topic: "Array",
  pattern: "Sliding Window",
  difficulty: "Hard",
  links: { leetcode: null, gfg: null },
  order: 35
},
{
  id: 36,
  title: "Max Consecutive Ones III",
  topic: "Array",
  pattern: "Sliding Window",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/max-consecutive-ones-iii/",
    gfg: null
  },
  order: 36
},
{
  id: 37,
  title: "Fruit Into Baskets",
  topic: "Array",
  pattern: "Sliding Window",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/fruit-into-baskets/",
    gfg: null
  },
  order: 37
},
{
  id: 38,
  title: "Subarray Product Less Than K",
  topic: "Array",
  pattern: "Sliding Window",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/subarray-product-less-than-k/",
    gfg: null
  },
  order: 38
},
{
  id: 39,
  title: "Longest Repeating Character Replacement",
  topic: "Array",
  pattern: "Sliding Window",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/longest-repeating-character-replacement/",
    gfg: null
  },
  order: 39
},
{
  id: 40,
  title: "Sliding Window Maximum",
  topic: "Array",
  pattern: "Sliding Window",
  difficulty: "Hard",
  links: {
    leetcode: "https://leetcode.com/problems/sliding-window-maximum/",
    gfg: null
  },
  order: 40
},
{
  id: 41,
  title: "Two Sum",
  topic: "Array",
  pattern: "Hashing",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/two-sum/",
    gfg: null
  },
  order: 41
},
{
  id: 42,
  title: "Frequency of Elements",
  topic: "Array",
  pattern: "Hashing",
  difficulty: "Easy",
  links: { leetcode: null, gfg: null },
  order: 42
},
{
  id: 43,
  title: "Longest Consecutive Sequence",
  topic: "Array",
  pattern: "Hashing",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/longest-consecutive-sequence/",
    gfg: null
  },
  order: 43
},
{
  id: 44,
  title: "Subarray with Sum Zero",
  topic: "Array",
  pattern: "Hashing",
  difficulty: "Medium",
  links: { leetcode: null, gfg: null },
  order: 44
},
{
  id: 45,
  title: "Majority Element",
  topic: "Array",
  pattern: "Hashing",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/majority-element/",
    gfg: null
  },
  order: 45
},
{
  id: 46,
  title: "Intersection of Two Arrays",
  topic: "Array",
  pattern: "Hashing",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/intersection-of-two-arrays/",
    gfg: null
  },
  order: 46
},
{
  id: 47,
  title: "Union of Two Arrays",
  topic: "Array",
  pattern: "Hashing",
  difficulty: "Easy",
  links: { leetcode: null, gfg: null },
  order: 47
},
{
  id: 48,
  title: "Count Distinct Elements",
  topic: "Array",
  pattern: "Hashing",
  difficulty: "Easy",
  links: { leetcode: null, gfg: null },
  order: 48
},
{
  id: 49,
  title: "Subarray Sum Equals K",
  topic: "Array",
  pattern: "Hashing",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/subarray-sum-equals-k/",
    gfg: null
  },
  order: 49
},
{
  id: 50,
  title: "Majority Element II",
  topic: "Array",
  pattern: "Hashing",
  difficulty: "Hard",
  links: {
    leetcode: "https://leetcode.com/problems/majority-element-ii/",
    gfg: null
  },
  order: 50
},

  // 🟡 Medium Level (Remaining)
 
  //  =============================String=============================

  // 🟢 Easy Level
 {
  id: 1,
  title: "Reverse a String",
  topic: "String",
  pattern: "Two Pointers",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/reverse-string/",
    gfg: "https://www.geeksforgeeks.org/reverse-a-string/"
  },
  order: 1
},
{
  id: 2,
  title: "Check Palindrome",
  topic: "String",
  pattern: "Two Pointers",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/valid-palindrome/",
    gfg: "https://www.geeksforgeeks.org/palindrome-string/"
  },
  order: 2
},
{
  id: 3,
  title: "Remove Palindromic Subsequences",
  topic: "String",
  pattern: "Two Pointers",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/remove-palindromic-subsequences/",
    gfg: null
  },
  order: 3
},
{
  id: 4,
  title: "Check Subsequence",
  topic: "String",
  pattern: "Two Pointers",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/is-subsequence/",
    gfg: "https://www.geeksforgeeks.org/check-for-subsequence/"
  },
  order: 4
},
{
  id: 5,
  title: "Reverse Words in String II",
  topic: "String",
  pattern: "Two Pointers",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/reverse-words-in-a-string-ii/",
    gfg: null
  },
  order: 5
},
{
  id: 6,
  title: "Valid Anagram",
  topic: "String",
  pattern: "Hashing",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/valid-anagram/",
    gfg: "https://www.geeksforgeeks.org/anagram/"
  },
  order: 6
},
{
  id: 7,
  title: "Check Pangram",
  topic: "String",
  pattern: "Hashing",
  difficulty: "Easy",
  links: {
    leetcode: null,
    gfg: "https://www.geeksforgeeks.org/check-if-a-string-is-a-pangram/"
  },
  order: 7
},
{
  id: 8,
  title: "Isomorphic Strings",
  topic: "String",
  pattern: "Hashing",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/isomorphic-strings/",
    gfg: "https://www.geeksforgeeks.org/check-if-two-strings-are-isomorphic/"
  },
  order: 8
},
{
  id: 9,
  title: "Group Anagrams",
  topic: "String",
  pattern: "Hashing",
  difficulty: "Hard",
  links: {
    leetcode: "https://leetcode.com/problems/group-anagrams/",
    gfg: "https://www.geeksforgeeks.org/group-anagrams/"
  },
  order: 9
},
{
  id: 10,
  title: "First Non-Repeating Character",
  topic: "String",
  pattern: "Hashing",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/first-unique-character-in-a-string/",
    gfg: "https://www.geeksforgeeks.org/non-repeating-character/"
  },
  order: 10
},
{
  id: 11,
  title: "Valid Parentheses",
  topic: "String",
  pattern: "Stack",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/valid-parentheses/",
    gfg: "https://www.geeksforgeeks.org/parenthesis-checker/"
  },
  order: 11
},
{
  id: 12,
  title: "Remove Outermost Parentheses",
  topic: "String",
  pattern: "Stack",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/remove-outermost-parentheses/",
    gfg: null
  },
  order: 12
},
{
  id: 13,
  title: "Minimum Add to Make Parentheses Valid",
  topic: "String",
  pattern: "Stack",
  difficulty: "Hard",
  links: {
    leetcode: "https://leetcode.com/problems/minimum-add-to-make-parentheses-valid/",
    gfg: null
  },
  order: 13
},
{
  id: 14,
  title: "Decode String",
  topic: "String",
  pattern: "Stack",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/decode-string/",
    gfg: "https://www.geeksforgeeks.org/decode-string-recursively-encoded/"
  },
  order: 14
},
{
  id: 15,
  title: "Remove All Adjacent Duplicates",
  topic: "String",
  pattern: "Stack",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/",
    gfg: null
  },
  order: 15
},
{
  id: 16,
  title: "Longest Substring Without Repeating Characters",
  topic: "String",
  pattern: "Sliding Window",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
    gfg: null
  },
  order: 16
},
{
  id: 17,
  title: "Longest Repeating Character Replacement",
  topic: "String",
  pattern: "Sliding Window",
  difficulty: "Hard",
  links: {
    leetcode: "https://leetcode.com/problems/longest-repeating-character-replacement/",
    gfg: null
  },
  order: 17
},
{
  id: 18,
  title: "Minimum Window Substring",
  topic: "String",
  pattern: "Sliding Window",
  difficulty: "Hard",
  links: {
    leetcode: "https://leetcode.com/problems/minimum-window-substring/",
    gfg: null
  },
  order: 18
},
{
  id: 19,
  title: "Permutation in String",
  topic: "String",
  pattern: "Sliding Window",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/permutation-in-string/",
    gfg: null
  },
  order: 19
},
{
  id: 20,
  title: "Find All Anagrams in a String",
  topic: "String",
  pattern: "Sliding Window",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/find-all-anagrams-in-a-string/",
    gfg: null
  },
  order: 20
},
{
  id: 21,
  title: "Check Rotation of String",
  topic: "String",
  pattern: "String Matching",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/rotate-string/",
    gfg: null
  },
  order: 21
},
{
  id: 22,
  title: "Implement strStr()",
  topic: "String",
  pattern: "String Matching",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/find-the-index-of-the-first-occurrence-in-a-string/",
    gfg: null
  },
  order: 22
},
{
  id: 23,
  title: "KMP Algorithm",
  topic: "String",
  pattern: "String Matching",
  difficulty: "Hard",
  links: {
    leetcode: null,
    gfg: "https://www.geeksforgeeks.org/kmp-algorithm-for-pattern-searching/"
  },
  order: 23
},
{
  id: 24,
  title: "Rabin Karp Algorithm",
  topic: "String",
  pattern: "String Matching",
  difficulty: "Hard",
  links: {
    leetcode: null,
    gfg: "https://www.geeksforgeeks.org/rabin-karp-algorithm-for-pattern-searching/"
  },
  order: 24
},
{
  id: 25,
  title: "Z Algorithm",
  topic: "String",
  pattern: "String Matching",
  difficulty: "Hard",
  links: {
    leetcode: null,
    gfg: "https://www.geeksforgeeks.org/z-algorithm-linear-time-pattern-searching-algorithm/"
  },
  order: 25
},
  // ========================Linked List=================================

  // 🟢 Easy Level
 {
  id: 51,
  title: "Design Linked List",
  topic: "Linked List",
  pattern: "Traversal & Basics",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/design-linked-list/",
    gfg: "https://www.geeksforgeeks.org/introduction-to-linked-list/"
  },
  order: 1
},
{
  id: 52,
  title: "Linked List Traversal",
  topic: "Linked List",
  pattern: "Traversal & Basics",
  difficulty: "Easy",
  links: {
    leetcode: "",
    gfg: "https://www.geeksforgeeks.org/linked-list-traversal/"
  },
  order: 2
},
{
  id: 53,
  title: "Insert at Beginning",
  topic: "Linked List",
  pattern: "Traversal & Basics",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/design-linked-list/",
    gfg: "https://www.geeksforgeeks.org/insert-a-node-at-front-of-a-given-linked-list/"
  },
  order: 3
},
{
  id: 54,
  title: "Insert at End",
  topic: "Linked List",
  pattern: "Traversal & Basics",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/design-linked-list/",
    gfg: "https://www.geeksforgeeks.org/insert-a-node-at-the-end-of-a-linked-list/"
  },
  order: 4
},
{
  id: 55,
  title: "Delete Node in Linked List",
  topic: "Linked List",
  pattern: "Traversal & Basics",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/delete-node-in-a-linked-list/",
    gfg: "https://www.geeksforgeeks.org/delete-a-node-in-a-single-linked-list/"
  },
  order: 5
},
{
  id: 56,
  title: "Reverse a Linked List",
  topic: "Linked List",
  pattern: "Two Pointers",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/reverse-linked-list/",
    gfg: "https://www.geeksforgeeks.org/reverse-a-linked-list/"
  },
  order: 6
},
{
  id: 57,
  title: "Middle of Linked List",
  topic: "Linked List",
  pattern: "Two Pointers",
  difficulty: "Easy",
  links: {
    leetcode: "https://leetcode.com/problems/middle-of-the-linked-list/",
    gfg: "https://www.geeksforgeeks.org/finding-middle-element-linked-list/"
  },
  order: 7
},
{
  id: 58,
  title: "Check Palindrome Linked List",
  topic: "Linked List",
  pattern: "Two Pointers",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/palindrome-linked-list/",
    gfg: "https://www.geeksforgeeks.org/check-if-linked-list-is-palindrome/"
  },
  order: 8
},
{
  id: 59,
  title: "Intersection of Two Linked Lists",
  topic: "Linked List",
  pattern: "Two Pointers",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/intersection-of-two-linked-lists/",
    gfg: "https://www.geeksforgeeks.org/intersection-point-y-shapped-linked-lists/"
  },
  order: 9
},
{
  id: 60,
  title: "Remove Nth Node From End",
  topic: "Linked List",
  pattern: "Two Pointers",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/remove-nth-node-from-end-of-list/",
    gfg: "https://www.geeksforgeeks.org/remove-nth-node-from-end-of-linked-list/"
  },
  order: 10
},
{
  id: 61,
  title: "Rotate Linked List",
  topic: "Linked List",
  pattern: "Two Pointers",
  difficulty: "Hard",
  links: {
    leetcode: "https://leetcode.com/problems/rotate-list/",
    gfg: "https://www.geeksforgeeks.org/rotate-a-linked-list/"
  },
  order: 11
},
{
  id: 62,
  title: "Detect Loop in Linked List",
  topic: "Linked List",
  pattern: "Cycle Detection",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/linked-list-cycle/",
    gfg: "https://www.geeksforgeeks.org/detect-loop-in-a-linked-list/"
  },
  order: 12
},
{
  id: 63,
  title: "Find Starting Point of Loop",
  topic: "Linked List",
  pattern: "Cycle Detection",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/linked-list-cycle-ii/",
    gfg: "https://www.geeksforgeeks.org/find-first-node-of-loop-in-linked-list/"
  },
  order: 13
},
{
  id: 64,
  title: "Remove Loop in Linked List",
  topic: "Linked List",
  pattern: "Cycle Detection",
  difficulty: "Medium",
  links: {
    leetcode: "",
    gfg: "https://www.geeksforgeeks.org/remove-loop-in-a-linked-list/"
  },
  order: 14
},
{
  id: 65,
  title: "Odd Even Linked List",
  topic: "Linked List",
  pattern: "Rearrangement",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/odd-even-linked-list/",
    gfg: "https://www.geeksforgeeks.org/rearrange-a-linked-list-in-place/"
  },
  order: 15
},
{
  id: 66,
  title: "Sort a Linked List",
  topic: "Linked List",
  pattern: "Merge Sort",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/sort-list/",
    gfg: "https://www.geeksforgeeks.org/sort-a-linked-list/"
  },
  order: 16
},
{
  id: 67,
  title: "Segregate Even and Odd Nodes",
  topic: "Linked List",
  pattern: "Rearrangement",
  difficulty: "Hard",
  links: {
    leetcode: "",
    gfg: "https://www.geeksforgeeks.org/segregate-even-and-odd-nodes-in-a-linked-list/"
  },
  order: 17
},
{
  id: 68,
  title: "Reverse Linked List in K Groups",
  topic: "Linked List",
  pattern: "Divide & Conquer",
  difficulty: "Hard",
  links: {
    leetcode: "https://leetcode.com/problems/reverse-nodes-in-k-group/",
    gfg: "https://www.geeksforgeeks.org/reverse-a-linked-list-in-groups-of-given-size/"
  },
  order: 18
},
{
  id: 69,
  title: "Add Two Numbers",
  topic: "Linked List",
  pattern: "Math",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/add-two-numbers/",
    gfg: "https://www.geeksforgeeks.org/add-two-numbers-represented-by-linked-lists/"
  },
  order: 19
},
{
  id: 70,
  title: "Clone Linked List with Random Pointer",
  topic: "Linked List",
  pattern: "HashMap",
  difficulty: "Hard",
  links: {
    leetcode: "https://leetcode.com/problems/copy-list-with-random-pointer/",
    gfg: "https://www.geeksforgeeks.org/clone-linked-list-next-random-pointer-o1-space/"
  },
  order: 20
},
{
  id: 71,
  title: "Flatten a Multilevel Linked List",
  topic: "Linked List",
  pattern: "DFS",
  difficulty: "Hard",
  links: {
    leetcode: "https://leetcode.com/problems/flatten-a-multilevel-doubly-linked-list/",
    gfg: "https://www.geeksforgeeks.org/flattening-a-linked-list/"
  },
  order: 21
},
{
  id: 72,
  title: "LRU Cache",
  topic: "Linked List",
  pattern: "DLL + HashMap",
  difficulty: "Hard",
  links: {
    leetcode: "https://leetcode.com/problems/lru-cache/",
    gfg: "https://www.geeksforgeeks.org/lru-cache-implementation/"
  },
  order: 22
},
{
  id: 73,
  title: "Merge K Sorted Linked Lists",
  topic: "Linked List",
  pattern: "Heap / Divide & Conquer",
  difficulty: "Hard",
  links: {
    leetcode: "https://leetcode.com/problems/merge-k-sorted-lists/",
    gfg: "https://www.geeksforgeeks.org/merge-k-sorted-linked-lists/"
  },
  order: 23
},

  //=====================Stack=======================

  // 🟢 Easy Level
{
  id: 1,
  title: "Implement Stack using Array",
  topic: "Stack",
  pattern: "Implementation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "https://www.geeksforgeeks.org/implement-a-stack-using-array/" },
  order: 1
},
{
  id: 2,
  title: "Implement Stack using Linked List",
  topic: "Stack",
  pattern: "Implementation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "https://www.geeksforgeeks.org/implement-a-stack-using-linked-list/" },
  order: 2
},
{
  id: 3,
  title: "Implement Stack using Two Queues",
  topic: "Stack",
  pattern: "Implementation",
  difficulty: "Easy",
  links: { leetcode: "https://leetcode.com/problems/implement-stack-using-queues/", gfg: "" },
  order: 3
},
{
  id: 4,
  title: "Implement Stack using One Queue",
  topic: "Stack",
  pattern: "Implementation",
  difficulty: "Medium",
  links: { leetcode: "https://leetcode.com/problems/implement-stack-using-queues/", gfg: "" },
  order: 4
},
{
  id: 5,
  title: "Implement Stack using Deque",
  topic: "Stack",
  pattern: "Implementation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "https://www.geeksforgeeks.org/stack-using-deque/" },
  order: 5
},
{
  id: 6,
  title: "Implement Two Stacks in One Array",
  topic: "Stack",
  pattern: "Implementation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "https://www.geeksforgeeks.org/implement-two-stacks-in-an-array/" },
  order: 6
},
{
  id: 7,
  title: "Implement K Stacks in One Array",
  topic: "Stack",
  pattern: "Implementation",
  difficulty: "Medium",
  links: { leetcode: "", gfg: "https://www.geeksforgeeks.org/efficiently-implement-k-stacks-single-array/" },
  order: 7
},
{
  id: 8,
  title: "Dynamic Array Stack Implementation",
  topic: "Stack",
  pattern: "Implementation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 8
},
{
  id: 9,
  title: "Fixed Size Stack Implementation",
  topic: "Stack",
  pattern: "Implementation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 9
},
{
  id: 10,
  title: "Stack Implementation using STL",
  topic: "Stack",
  pattern: "Implementation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 10
},
{
  id: 11,
  title: "Push Operation in Stack",
  topic: "Stack",
  pattern: "Basic Operation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 11
},
{
  id: 12,
  title: "Pop Operation in Stack",
  topic: "Stack",
  pattern: "Basic Operation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 12
},
{
  id: 13,
  title: "Peek Operation in Stack",
  topic: "Stack",
  pattern: "Basic Operation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 13
},
{
  id: 14,
  title: "Check if Stack is Empty",
  topic: "Stack",
  pattern: "Basic Operation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 14
},
{
  id: 15,
  title: "Check if Stack is Full",
  topic: "Stack",
  pattern: "Basic Operation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 15
},
{
  id: 16,
  title: "Reverse a String using Stack",
  topic: "Stack",
  pattern: "Basic Operation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 16
},
{
  id: 17,
  title: "Reverse Stack using Recursion",
  topic: "Stack",
  pattern: "Basic Operation",
  difficulty: "Medium",
  links: { leetcode: "", gfg: "" },
  order: 17
},
{
  id: 18,
  title: "Find Middle Element of Stack",
  topic: "Stack",
  pattern: "Basic Operation",
  difficulty: "Medium",
  links: { leetcode: "", gfg: "" },
  order: 18
},
{
  id: 19,
  title: "Delete Middle Element of Stack",
  topic: "Stack",
  pattern: "Basic Operation",
  difficulty: "Medium",
  links: { leetcode: "", gfg: "" },
  order: 19
},
{
  id: 20,
  title: "Sort Stack using Recursion",
  topic: "Stack",
  pattern: "Basic Operation",
  difficulty: "Medium",
  links: { leetcode: "", gfg: "" },
  order: 20
},
{
  id: 21,
  title: "Evaluate Postfix Expression",
  topic: "Stack",
  pattern: "Expression Evaluation",
  difficulty: "Easy",
  links: { leetcode: "https://leetcode.com/problems/evaluate-reverse-polish-notation/", gfg: "" },
  order: 21
},
{
  id: 22,
  title: "Evaluate Prefix Expression",
  topic: "Stack",
  pattern: "Expression Evaluation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 22
},
{
  id: 23,
  title: "Convert Infix to Postfix",
  topic: "Stack",
  pattern: "Expression Evaluation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 23
},
{
  id: 24,
  title: "Convert Infix to Prefix",
  topic: "Stack",
  pattern: "Expression Evaluation",
  difficulty: "Medium",
  links: { leetcode: "", gfg: "" },
  order: 24
},
{
  id: 25,
  title: "Convert Postfix to Infix",
  topic: "Stack",
  pattern: "Expression Evaluation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 25
},
{
  id: 26,
  title: "Balanced Parentheses",
  topic: "Stack",
  pattern: "Expression Evaluation",
  difficulty: "Medium",
  links: { leetcode: "https://leetcode.com/problems/valid-parentheses/", gfg: "" },
  order: 26
},
{
  id: 27,
  title: "Check Redundant Brackets",
  topic: "Stack",
  pattern: "Expression Evaluation",
  difficulty: "Medium",
  links: { leetcode: "", gfg: "" },
  order: 27
},
{
  id: 28,
  title: "Longest Valid Parentheses",
  topic: "Stack",
  pattern: "Expression Evaluation",
  difficulty: "Hard",
  links: { leetcode: "https://leetcode.com/problems/longest-valid-parentheses/", gfg: "" },
  order: 28
},
{
  id: 29,
  title: "Minimum Bracket Reversal",
  topic: "Stack",
  pattern: "Expression Evaluation",
  difficulty: "Medium",
  links: { leetcode: "", gfg: "" },
  order: 29
},
{
  id: 30,
  title: "Expression Evaluation with + - * /",
  topic: "Stack",
  pattern: "Expression Evaluation",
  difficulty: "Hard",
  links: { leetcode: "https://leetcode.com/problems/basic-calculator-iii/", gfg: "" },
  order: 30
},
{
  id: 31,
  title: "Next Greater Element",
  topic: "Stack",
  pattern: "Monotonic Stack",
  difficulty: "Easy",
  links: { leetcode: "https://leetcode.com/problems/next-greater-element-i/", gfg: "" },
  order: 31
},
{
  id: 32,
  title: "Previous Greater Element",
  topic: "Stack",
  pattern: "Monotonic Stack",
  difficulty: "Medium",
  links: { leetcode: "", gfg: "" },
  order: 32
},
{
  id: 33,
  title: "Next Smaller Element",
  topic: "Stack",
  pattern: "Monotonic Stack",
  difficulty: "Medium",
  links: { leetcode: "", gfg: "" },
  order: 33
},
{
  id: 34,
  title: "Stock Span Problem",
  topic: "Stack",
  pattern: "Monotonic Stack",
  difficulty: "Medium",
  links: { leetcode: "", gfg: "" },
  order: 34
},
{
  id: 35,
  title: "Largest Rectangle in Histogram",
  topic: "Stack",
  pattern: "Monotonic Stack",
  difficulty: "Medium",
  links: { leetcode: "https://leetcode.com/problems/largest-rectangle-in-histogram/", gfg: "" },
  order: 35
},
{
  id: 36,
  title: "Trapping Rain Water",
  topic: "Stack",
  pattern: "Monotonic Stack",
  difficulty: "Medium",
  links: { leetcode: "https://leetcode.com/problems/trapping-rain-water/", gfg: "" },
  order: 36
},
{
  id: 37,
  title: "Maximum Area in Binary Matrix",
  topic: "Stack",
  pattern: "Monotonic Stack",
  difficulty: "Hard",
  links: { leetcode: "https://leetcode.com/problems/maximal-rectangle/", gfg: "" },
  order: 37
},
{
  id: 38,
  title: "Sliding Window Maximum",
  topic: "Stack",
  pattern: "Monotonic Stack",
  difficulty: "Medium",
  links: { leetcode: "https://leetcode.com/problems/sliding-window-maximum/", gfg: "" },
  order: 38
},
{
  id: 39,
  title: "Daily Temperatures",
  topic: "Stack",
  pattern: "Monotonic Stack",
  difficulty: "Medium",
  links: { leetcode: "https://leetcode.com/problems/daily-temperatures/", gfg: "" },
  order: 39
},
{
  id: 40,
  title: "Asteroid Collision",
  topic: "Stack",
  pattern: "Monotonic Stack",
  difficulty: "Medium",
  links: { leetcode: "https://leetcode.com/problems/asteroid-collision/", gfg: "" },
  order: 40
},
{
  id: 41,
  title: "Implement Min Stack",
  topic: "Stack",
  pattern: "Special Stack",
  difficulty: "Medium",
  links: { leetcode: "https://leetcode.com/problems/min-stack/", gfg: "" },
  order: 41
},
{
  id: 42,
  title: "Implement Max Stack",
  topic: "Stack",
  pattern: "Special Stack",
  difficulty: "Medium",
  links: { leetcode: "", gfg: "" },
  order: 42
},
{
  id: 43,
  title: "Celebrity Problem",
  topic: "Stack",
  pattern: "Stack + Logic",
  difficulty: "Medium",
  links: { leetcode: "", gfg: "" },
  order: 43
},
{
  id: 44,
  title: "Sort Stack using Another Stack",
  topic: "Stack",
  pattern: "Stack + Logic",
  difficulty: "Medium",
  links: { leetcode: "", gfg: "" },
  order: 44
},
{
  id: 45,
  title: "Design Stack with Increment Operation",
  topic: "Stack",
  pattern: "Special Stack",
  difficulty: "Medium",
  links: { leetcode: "https://leetcode.com/problems/design-a-stack-with-increment-operation/", gfg: "" },
  order: 45
},
{
  id: 46,
  title: "Maximum Frequency Stack",
  topic: "Stack",
  pattern: "Stack + Hashing",
  difficulty: "Hard",
  links: { leetcode: "https://leetcode.com/problems/maximum-frequency-stack/", gfg: "" },
  order: 46
},
{
  id: 47,
  title: "Online Stock Span",
  topic: "Stack",
  pattern: "Stack + Logic",
  difficulty: "Medium",
  links: { leetcode: "https://leetcode.com/problems/online-stock-span/", gfg: "" },
  order: 47
},
{
  id: 48,
  title: "Decode String",
  topic: "Stack",
  pattern: "Stack + Logic",
  difficulty: "Medium",
  links: { leetcode: "https://leetcode.com/problems/decode-string/", gfg: "" },
  order: 48
},
{
  id: 49,
  title: "Remove Adjacent Duplicates",
  topic: "Stack",
  pattern: "Stack + Logic",
  difficulty: "Easy",
  links: { leetcode: "https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/", gfg: "" },
  order: 49
},
{
  id: 50,
  title: "Backspace String Compare",
  topic: "Stack",
  pattern: "Stack + Logic",
  difficulty: "Easy",
  links: { leetcode: "https://leetcode.com/problems/backspace-string-compare/", gfg: "" },
  order: 50
},

  // ===================================Queue=========================

   // 🟢 Easy Level
  {
  id: 201,
  title: "Implement Queue using Array",
  topic: "Queue",
  pattern: "Implementation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "https://www.geeksforgeeks.org/queue-set-1introduction-and-array-implementation/" },
  order: 1
},
{
  id: 202,
  title: "Implement Queue using Linked List",
  topic: "Queue",
  pattern: "Implementation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "https://www.geeksforgeeks.org/queue-linked-list-implementation/" },
  order: 2
},
{
  id: 203,
  title: "Implement Queue using Two Stacks",
  topic: "Queue",
  pattern: "Implementation",
  difficulty: "Easy",
  links: { leetcode: "https://leetcode.com/problems/implement-queue-using-stacks/", gfg: "" },
  order: 3
},
{
  id: 204,
  title: "Implement Queue using One Stack",
  topic: "Queue",
  pattern: "Implementation",
  difficulty: "Medium",
  links: { leetcode: "", gfg: "" },
  order: 4
},
{
  id: 205,
  title: "Implement Queue using Deque",
  topic: "Queue",
  pattern: "Implementation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 5
},
{
  id: 206,
  title: "Fixed Size Queue Implementation",
  topic: "Queue",
  pattern: "Implementation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 6
},
{
  id: 207,
  title: "Dynamic Queue Implementation",
  topic: "Queue",
  pattern: "Implementation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 7
},
{
  id: 208,
  title: "Queue Implementation using STL",
  topic: "Queue",
  pattern: "Implementation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 8
},
{
  id: 209,
  title: "Multiple Queues in One Array",
  topic: "Queue",
  pattern: "Implementation",
  difficulty: "Medium",
  links: { leetcode: "", gfg: "" },
  order: 9
},
{
  id: 210,
  title: "Priority Queue Basic Implementation",
  topic: "Queue",
  pattern: "Implementation",
  difficulty: "Medium",
  links: { leetcode: "", gfg: "" },
  order: 10
},
{
  id: 211,
  title: "Enqueue Operation",
  topic: "Queue",
  pattern: "Basic Operation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 11
},
{
  id: 212,
  title: "Dequeue Operation",
  topic: "Queue",
  pattern: "Basic Operation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 12
},
{
  id: 213,
  title: "Front / Peek Operation",
  topic: "Queue",
  pattern: "Basic Operation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 13
},
{
  id: 214,
  title: "Check if Queue is Empty",
  topic: "Queue",
  pattern: "Basic Operation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 14
},
{
  id: 215,
  title: "Check if Queue is Full",
  topic: "Queue",
  pattern: "Basic Operation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 15
},
{
  id: 216,
  title: "Reverse Queue using Stack",
  topic: "Queue",
  pattern: "Basic Operation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 16
},
{
  id: 217,
  title: "Reverse Queue using Recursion",
  topic: "Queue",
  pattern: "Basic Operation",
  difficulty: "Medium",
  links: { leetcode: "", gfg: "" },
  order: 17
},
{
  id: 218,
  title: "Find Size of Queue",
  topic: "Queue",
  pattern: "Basic Operation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 18
},
{
  id: 219,
  title: "Print Queue Elements",
  topic: "Queue",
  pattern: "Basic Operation",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 19
},
{
  id: 220,
  title: "Delete Middle Element of Queue",
  topic: "Queue",
  pattern: "Basic Operation",
  difficulty: "Medium",
  links: { leetcode: "", gfg: "" },
  order: 20
},
{
  id: 221,
  title: "Implement Circular Queue",
  topic: "Queue",
  pattern: "Circular Queue",
  difficulty: "Easy",
  links: { leetcode: "https://leetcode.com/problems/design-circular-queue/", gfg: "" },
  order: 21
},
{
  id: 222,
  title: "Check Full Condition in Circular Queue",
  topic: "Queue",
  pattern: "Circular Queue",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 22
},
{
  id: 223,
  title: "Check Empty Condition in Circular Queue",
  topic: "Queue",
  pattern: "Circular Queue",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 23
},
{
  id: 224,
  title: "Implement Deque using Array",
  topic: "Queue",
  pattern: "Deque",
  difficulty: "Medium",
  links: { leetcode: "https://leetcode.com/problems/design-circular-deque/", gfg: "" },
  order: 24
},
{
  id: 225,
  title: "Input Restricted Deque",
  topic: "Queue",
  pattern: "Deque",
  difficulty: "Medium",
  links: { leetcode: "", gfg: "" },
  order: 25
},
{
  id: 226,
  title: "Output Restricted Deque",
  topic: "Queue",
  pattern: "Deque",
  difficulty: "Medium",
  links: { leetcode: "", gfg: "" },
  order: 26
},
{
  id: 227,
  title: "Double Ended Queue Operations",
  topic: "Queue",
  pattern: "Deque",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 27
},
{
  id: 228,
  title: "Circular Deque Overflow Condition",
  topic: "Queue",
  pattern: "Deque",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 28
},
{
  id: 229,
  title: "Circular Deque Underflow Condition",
  topic: "Queue",
  pattern: "Deque",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 29
},
{
  id: 230,
  title: "Design Circular Deque",
  topic: "Queue",
  pattern: "Deque",
  difficulty: "Hard",
  links: { leetcode: "https://leetcode.com/problems/design-circular-deque/", gfg: "" },
  order: 30
},
{
  id: 231,
  title: "Generate Binary Numbers from 1 to N",
  topic: "Queue",
  pattern: "BFS",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 31
},
{
  id: 232,
  title: "Level Order Traversal of Binary Tree",
  topic: "Queue",
  pattern: "BFS",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 32
},
{
  id: 233,
  title: "Rotten Oranges",
  topic: "Queue",
  pattern: "BFS",
  difficulty: "Medium",
  links: { leetcode: "https://leetcode.com/problems/rotting-oranges/", gfg: "" },
  order: 33
},
{
  id: 234,
  title: "Sliding Window Maximum",
  topic: "Queue",
  pattern: "Sliding Window",
  difficulty: "Medium",
  links: { leetcode: "https://leetcode.com/problems/sliding-window-maximum/", gfg: "" },
  order: 34
},
{
  id: 235,
  title: "First Negative Number in Every Window",
  topic: "Queue",
  pattern: "Sliding Window",
  difficulty: "Medium",
  links: { leetcode: "", gfg: "" },
  order: 35
},
{
  id: 236,
  title: "Sum of Min and Max in Window",
  topic: "Queue",
  pattern: "Sliding Window",
  difficulty: "Medium",
  links: { leetcode: "", gfg: "" },
  order: 36
},
{
  id: 237,
  title: "Minimum Time to Rot All Oranges",
  topic: "Queue",
  pattern: "BFS",
  difficulty: "Hard",
  links: { leetcode: "", gfg: "" },
  order: 37
},
{
  id: 238,
  title: "Shortest Path in Binary Matrix",
  topic: "Queue",
  pattern: "BFS",
  difficulty: "Hard",
  links: { leetcode: "", gfg: "" },
  order: 38
},
{
  id: 239,
  title: "Distance of Nearest Cell Having 1",
  topic: "Queue",
  pattern: "BFS",
  difficulty: "Hard",
  links: { leetcode: "", gfg: "" },
  order: 39
},
{
  id: 240,
  title: "Sliding Window Minimum",
  topic: "Queue",
  pattern: "Sliding Window",
  difficulty: "Medium",
  links: { leetcode: "", gfg: "" },
  order: 40
},
{
  id: 241,
  title: "LRU Cache",
  topic: "Queue",
  pattern: "Queue + HashMap",
  difficulty: "Medium",
  links: { leetcode: "https://leetcode.com/problems/lru-cache/", gfg: "" },
  order: 41
},
{
  id: 242,
  title: "First Non-Repeating Character in Stream",
  topic: "Queue",
  pattern: "Queue + HashMap",
  difficulty: "Medium",
  links: { leetcode: "", gfg: "" },
  order: 42
},
{
  id: 243,
  title: "Design Hit Counter",
  topic: "Queue",
  pattern: "Queue + Logic",
  difficulty: "Medium",
  links: { leetcode: "https://leetcode.com/problems/design-hit-counter/", gfg: "" },
  order: 43
},
{
  id: 244,
  title: "Implement Max Queue",
  topic: "Queue",
  pattern: "Special Queue",
  difficulty: "Hard",
  links: { leetcode: "", gfg: "" },
  order: 44
},
{
  id: 245,
  title: "Implement Min Queue",
  topic: "Queue",
  pattern: "Special Queue",
  difficulty: "Hard",
  links: { leetcode: "", gfg: "" },
  order: 45
},
{
  id: 246,
  title: "Gas Station Queue Simulation",
  topic: "Queue",
  pattern: "Queue + Logic",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 46
},
{
  id: 247,
  title: "Ticket Counter Simulation",
  topic: "Queue",
  pattern: "Queue + Logic",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 47
},
{
  id: 248,
  title: "CPU Task Scheduling",
  topic: "Queue",
  pattern: "Queue + Logic",
  difficulty: "Medium",
  links: { leetcode: "", gfg: "" },
  order: 48
},
{
  id: 249,
  title: "Maximum Frequency Queue",
  topic: "Queue",
  pattern: "Queue + HashMap",
  difficulty: "Hard",
  links: { leetcode: "", gfg: "" },
  order: 49
},
{
  id: 250,
  title: "Process Management using Queue",
  topic: "Queue",
  pattern: "Queue + Logic",
  difficulty: "Easy",
  links: { leetcode: "", gfg: "" },
  order: 50
},


  // ================================= Binary Search =======================

  // 🟢 Easy Level
  // 🟡 Medium Level (continue)
{
  id: 150,
  title: "Find Element in Nearly Sorted Array",
  topic: "Binary Search",
  pattern: "Binary Search Variant",
  difficulty: "Medium",
  links: {
    leetcode: "",
    gfg: "https://www.geeksforgeeks.org/search-almost-sorted-array/"
  },
  order: 26
},
{
  id: 151,
  title: "Find Minimum Difference Element",
  topic: "Binary Search",
  pattern: "Binary Search Variant",
  difficulty: "Medium",
  links: {
    leetcode: "",
    gfg: "https://www.geeksforgeeks.org/find-minimum-difference-element-sorted-array/"
  },
  order: 27
},
{
  id: 152,
  title: "Find Next Alphabetical Element",
  topic: "Binary Search",
  pattern: "Binary Search Variant",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/find-smallest-letter-greater-than-target/",
    gfg: "https://www.geeksforgeeks.org/find-smallest-letter-greater-than-target/"
  },
  order: 28
},
{
  id: 153,
  title: "Search in Infinite Sorted Array",
  topic: "Binary Search",
  pattern: "Binary Search Variant",
  difficulty: "Medium",
  links: {
    leetcode: "",
    gfg: "https://www.geeksforgeeks.org/find-position-element-sorted-array-infinite-numbers/"
  },
  order: 29
},
{
  id: 154,
  title: "Index of First 1 in Binary Infinite Array",
  topic: "Binary Search",
  pattern: "Binary Search Variant",
  difficulty: "Medium",
  links: {
    leetcode: "",
    gfg: "https://www.geeksforgeeks.org/find-index-first-1-sorted-array-0s-1s/"
  },
  order: 30
},

// 🔵 Binary Search on Answer
{
  id: 155,
  title: "Capacity To Ship Packages Within D Days",
  topic: "Binary Search",
  pattern: "Binary Search on Answer",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/",
    gfg: "https://www.geeksforgeeks.org/capacity-to-ship-packages-within-d-days/"
  },
  order: 31
},
{
  id: 156,
  title: "Minimum Days to Make M Bouquets",
  topic: "Binary Search",
  pattern: "Binary Search on Answer",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/",
    gfg: "https://www.geeksforgeeks.org/minimum-days-to-make-m-bouquets/"
  },
  order: 32
},
{
  id: 157,
  title: "Smallest Divisor Given a Threshold",
  topic: "Binary Search",
  pattern: "Binary Search on Answer",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/",
    gfg: "https://www.geeksforgeeks.org/find-the-smallest-divisor-given-a-threshold/"
  },
  order: 33
},
{
  id: 158,
  title: "Minimum Speed to Arrive on Time",
  topic: "Binary Search",
  pattern: "Binary Search on Answer",
  difficulty: "Medium",
  links: {
    leetcode: "https://leetcode.com/problems/minimum-speed-to-arrive-on-time/",
    gfg: ""
  },
  order: 34
},
{
  id: 159,
  title: "Minimize Max Distance to Gas Station",
  topic: "Binary Search",
  pattern: "Binary Search on Answer",
  difficulty: "Medium",
  links: {
    leetcode: "",
    gfg: "https://www.geeksforgeeks.org/minimize-max-distance-to-gas-station/"
  },
  order: 35
},

// 🔴 Hard Level
{
  id: 160,
  title: "Search in 2D Matrix",
  topic: "Binary Search",
  pattern: "Binary Search on Matrix",
  difficulty: "Hard",
  links: {
    leetcode: "https://leetcode.com/problems/search-a-2d-matrix/",
    gfg: "https://www.geeksforgeeks.org/search-in-row-wise-and-column-wise-sorted-matrix/"
  },
  order: 36
},
{
  id: 161,
  title: "Search in Row-wise & Column-wise Sorted Matrix",
  topic: "Binary Search",
  pattern: "Binary Search on Matrix",
  difficulty: "Hard",
  links: {
    leetcode: "",
    gfg: "https://www.geeksforgeeks.org/search-element-sorted-matrix/"
  },
  order: 37
},
{
  id: 162,
  title: "Median of Row-wise Sorted Matrix",
  topic: "Binary Search",
  pattern: "Binary Search on Matrix",
  difficulty: "Hard",
  links: {
    leetcode: "",
    gfg: "https://www.geeksforgeeks.org/median-in-a-row-wise-sorted-matrix/"
  },
  order: 38
},
{
  id: 163,
  title: "Kth Smallest Element in Sorted Matrix",
  topic: "Binary Search",
  pattern: "Binary Search on Matrix",
  difficulty: "Hard",
  links: {
    leetcode: "https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/",
    gfg: "https://www.geeksforgeeks.org/kth-smallest-element-in-row-wise-column-wise-sorted-matrix/"
  },
  order: 39
},
{
  id: 164,
  title: "Kth Smallest Number in Multiplication Table",
  topic: "Binary Search",
  pattern: "Binary Search on Answer",
  difficulty: "Hard",
  links: {
    leetcode: "https://leetcode.com/problems/kth-smallest-number-in-multiplication-table/",
    gfg: ""
  },
  order: 40
},
{
  id: 165,
  title: "Find Peak Element in 2D Matrix",
  topic: "Binary Search",
  pattern: "Binary Search Variant",
  difficulty: "Hard",
  links: {
    leetcode: "",
    gfg: "https://www.geeksforgeeks.org/find-peak-element-in-2d-array/"
  },
  order: 41
},
{
  id: 166,
  title: "Kth Smallest Pair Distance",
  topic: "Binary Search",
  pattern: "Binary Search on Answer",
  difficulty: "Hard",
  links: {
    leetcode: "https://leetcode.com/problems/find-k-th-smallest-pair-distance/",
    gfg: ""
  },
  order: 42
},
{
  id: 167,
  title: "Nth Root of a Number",
  topic: "Binary Search",
  pattern: "Binary Search on Answer",
  difficulty: "Hard",
  links: {
    leetcode: "",
    gfg: "https://www.geeksforgeeks.org/n-th-root-of-a-number-using-binary-search/"
  },
  order: 43
},
{
  id: 168,
  title: "Maximum Candies Allocated to K Children",
  topic: "Binary Search",
  pattern: "Binary Search on Answer",
  difficulty: "Hard",
  links: {
    leetcode: "https://leetcode.com/problems/maximum-candies-allocated-to-k-children/",
    gfg: ""
  },
  order: 44
},
{
  id: 169,
  title: "Find Kth Missing Positive Number",
  topic: "Binary Search",
  pattern: "Binary Search Variant",
  difficulty: "Hard",
  links: {
    leetcode: "https://leetcode.com/problems/kth-missing-positive-number/",
    gfg: ""
  },
  order: 45
},
{
  id: 170,
  title: "Median of Two Sorted Arrays (Optimized)",
  topic: "Binary Search",
  pattern: "Binary Search on Answer",
  difficulty: "Hard",
  links: {
    leetcode: "https://leetcode.com/problems/median-of-two-sorted-arrays/",
    gfg: ""
  },
  order: 46
},
{
  id: 171,
  title: "Find Smallest Good Base",
  topic: "Binary Search",
  pattern: "Binary Search on Answer",
  difficulty: "Hard",
  links: {
    leetcode: "https://leetcode.com/problems/smallest-good-base/",
    gfg: ""
  },
  order: 47
},
{
  id: 172,
  title: "Divide Chocolate (Binary Search on Answer)",
  topic: "Binary Search",
  pattern: "Binary Search on Answer",
  difficulty: "Hard",
  links: {
    leetcode: "https://leetcode.com/problems/divide-chocolate/",
    gfg: ""
  },
  order: 48
},
{
  id: 173,
  title: "Minimum Limit of Balls in a Bag",
  topic: "Binary Search",
  pattern: "Binary Search on Answer",
  difficulty: "Hard",
  links: {
    leetcode: "https://leetcode.com/problems/minimum-limit-of-balls-in-a-bag/",
    gfg: ""
  },
  order: 49
},
{
  id: 174,
  title: "Maximum Running Time of N Computers",
  topic: "Binary Search",
  pattern: "Binary Search on Answer",
  difficulty: "Hard",
  links: {
    leetcode: "https://leetcode.com/problems/maximum-running-time-of-n-computers/",
    gfg: ""
  },
  order: 50
},
  // ==================== Recursion ==================

  // 🟢 Easy Level
  {
    id: 150,
    title: "Factorial of a Number",
    topic: "Recursion",
    pattern: "Simple Recursion",
    difficulty: "Easy",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/recursive-program-to-find-factorial-of-a-number/"
    },
    order: 1
  },
  {
    id: 151,
    title: "Fibonacci Series",
    topic: "Recursion",
    pattern: "Simple Recursion",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/fibonacci-number/",
      gfg: "https://www.geeksforgeeks.org/program-for-nth-fibonacci-number/"
    },
    order: 2
  },
  {
    id: 152,
    title: "Sum of N Natural Numbers",
    topic: "Recursion",
    pattern: "Simple Recursion",
    difficulty: "Easy",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/sum-of-n-numbers-using-recursion/"
    },
    order: 3
  },
  {
    id: 153,
    title: "Power of a Number (x^n)",
    topic: "Recursion",
    pattern: "Simple Recursion",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/powx-n/",
      gfg: "https://www.geeksforgeeks.org/write-a-recursive-function-to-calculate-powxn/"
    },
    order: 4
  },
  {
    id: 154,
    title: "Reverse a String",
    topic: "Recursion",
    pattern: "String Recursion",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/reverse-string/",
      gfg: "https://www.geeksforgeeks.org/write-a-recursive-function-to-reverse-a-string/"
    },
    order: 5
  },
  {
    id: 155,
    title: "Check Palindrome",
    topic: "Recursion",
    pattern: "String Recursion",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/valid-palindrome/",
      gfg: "https://www.geeksforgeeks.org/write-a-recursive-function-to-check-if-a-string-is-palindrome/"
    },
    order: 6
  },
  {
    id: 156,
    title: "Print Numbers from 1 to N",
    topic: "Recursion",
    pattern: "Simple Recursion",
    difficulty: "Easy",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/print-first-n-natural-numbers-using-recursion/"
    },
    order: 7
  },
  {
    id: 157,
    title: "Sum of Array Elements",
    topic: "Recursion",
    pattern: "Array Recursion",
    difficulty: "Easy",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/sum-array-elements-using-recursion/"
    },
    order: 8
  },
  {
    id: 158,
    title: "Find Maximum in Array",
    topic: "Recursion",
    pattern: "Array Recursion",
    difficulty: "Easy",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/find-maximum-element-array-using-recursion/"
    },
    order: 9
  },

  // 🟡 Medium Level
  {
    id: 159,
    title: "Tower of Hanoi",
    topic: "Recursion",
    pattern: "Backtracking / Recursion",
    difficulty: "Medium",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/c-program-for-tower-of-hanoi/"
    },
    order: 10
  },
  {
    id: 160,
    title: "Generate Subsets / Power Set",
    topic: "Recursion",
    pattern: "Backtracking",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/subsets/",
      gfg: "https://www.geeksforgeeks.org/power-set/"
    },
    order: 11
  },
  {
    id: 161,
    title: "Generate Permutations",
    topic: "Recursion",
    pattern: "Backtracking",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/permutations/",
      gfg: "https://www.geeksforgeeks.org/write-a-c-program-to-print-all-permutations-of-a-given-string/"
    },
    order: 12
  },
  {
    id: 162,
    title: "Print All Subsequences",
    topic: "Recursion",
    pattern: "Backtracking",
    difficulty: "Medium",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/print-subsequences-string/"
    },
    order: 13
  },
  {
    id: 163,
    title: "Sum of Digits of Number",
    topic: "Recursion",
    pattern: "Simple Recursion",
    difficulty: "Medium",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/sum-digits-number-using-recursion/"
    },
    order: 14
  },
  {
    id: 164,
    title: "Count Number of Digits",
    topic: "Recursion",
    pattern: "Simple Recursion",
    difficulty: "Medium",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/program-to-count-digits-in-a-number-using-recursion/"
    },
    order: 15
  },
  {
    id: 165,
    title: "GCD of Two Numbers",
    topic: "Recursion",
    pattern: "Simple Recursion",
    difficulty: "Medium",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/write-a-recursive-function-to-find-gcd/"
    },
    order: 16
  },
  {
    id: 166,
    title: "Josephus Problem",
    topic: "Recursion",
    pattern: "Recursion + Circular Logic",
    difficulty: "Medium",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/josephus-problem-set-1-a-on-solution/"
    },
    order: 17
  },
  {
    id: 167,
    title: "Check if Array is Sorted",
    topic: "Recursion",
    pattern: "Array Recursion",
    difficulty: "Medium",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/program-check-array-sorted-not-using-recursion/"
    },
    order: 18
  },

  // 🔴 Hard Level
  {
    id: 168,
    title: "N-Queens Problem",
    topic: "Backtracking",
    pattern: "Backtracking",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/n-queens/",
      gfg: "https://www.geeksforgeeks.org/n-queen-problem-backtracking-3/"
    },
    order: 19
  },
  {
    id: 169,
    title: "Sudoku Solver",
    topic: "Backtracking",
    pattern: "Backtracking",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/sudoku-solver/",
      gfg: "https://www.geeksforgeeks.org/sudoku-backtracking-7/"
    },
    order: 20
  },
  {
    id: 170,
    title: "Word Search in Grid",
    topic: "Backtracking",
    pattern: "Backtracking",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/word-search/",
      gfg: "https://www.geeksforgeeks.org/word-search-problem-backtracking-3/"
    },
    order: 21
  },
  {
    id: 171,
    title: "Count Ways to Reach Nth Stair (Staircase Problem)",
    topic: "Recursion",
    pattern: "Recursion / DP",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/climbing-stairs/",
      gfg: "https://www.geeksforgeeks.org/count-ways-reach-nth-stair/"
    },
    order: 22
  },
  {
    id: 172,
    title: "Rat in a Maze Problem",
    topic: "Backtracking",
    pattern: "Backtracking",
    difficulty: "Hard",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/rat-in-a-maze-backtracking-2/"
    },
    order: 23
  },
  {
    id: 173,
    title: "Palindrome Partitioning",
    topic: "Backtracking",
    pattern: "Backtracking",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/palindrome-partitioning/",
      gfg: "https://www.geeksforgeeks.org/palindrome-partitioning-backtracking-3/"
    },
    order: 24
  },
  {
    id: 174,
    title: "Expression Add Operators",
    topic: "Backtracking",
    pattern: "Backtracking",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/expression-add-operators/",
      gfg: "https://www.geeksforgeeks.org/expression-add-operators-backtracking/"
    },
    order: 25
  },

  // ============  Tree===========================

  // 🟢 Easy Level
  {
    id: 175,
    title: "Implement Binary Tree (Node class, insert, traversal)",
    topic: "Binary Tree",
    pattern: "Implementation",
    difficulty: "Easy",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/binary-tree-data-structure/"
    },
    order: 1
  },
  {
    id: 176,
    title: "Preorder Traversal (Recursive)",
    topic: "Binary Tree",
    pattern: "Traversal",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/binary-tree-preorder-traversal/",
      gfg: "https://www.geeksforgeeks.org/tree-traversals-inorder-preorder-and-postorder/"
    },
    order: 2
  },
  {
    id: 177,
    title: "Inorder Traversal (Recursive)",
    topic: "Binary Tree",
    pattern: "Traversal",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/binary-tree-inorder-traversal/",
      gfg: "https://www.geeksforgeeks.org/tree-traversals-inorder-preorder-and-postorder/"
    },
    order: 3
  },
  {
    id: 178,
    title: "Postorder Traversal (Recursive)",
    topic: "Binary Tree",
    pattern: "Traversal",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/binary-tree-postorder-traversal/",
      gfg: "https://www.geeksforgeeks.org/tree-traversals-inorder-preorder-and-postorder/"
    },
    order: 4
  },
  {
    id: 179,
    title: "Level Order Traversal (BFS)",
    topic: "Binary Tree",
    pattern: "Traversal / BFS",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/binary-tree-level-order-traversal/",
      gfg: "https://www.geeksforgeeks.org/level-order-tree-traversal/"
    },
    order: 5
  },
  {
    id: 180,
    title: "Height of Binary Tree",
    topic: "Binary Tree",
    pattern: "Recursion",
    difficulty: "Easy",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/write-a-c-program-to-find-the-maximum-depth-or-height-of-a-tree/"
    },
    order: 6
  },
  {
    id: 181,
    title: "Count Nodes in Binary Tree",
    topic: "Binary Tree",
    pattern: "Recursion",
    difficulty: "Easy",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/count-number-of-nodes-in-a-binary-tree/"
    },
    order: 7
  },
  {
    id: 182,
    title: "Check if Tree is Empty",
    topic: "Binary Tree",
    pattern: "Basic Check",
    difficulty: "Easy",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/check-if-binary-tree-is-empty/"
    },
    order: 8
  },
  {
    id: 183,
    title: "Sum of All Nodes",
    topic: "Binary Tree",
    pattern: "Recursion",
    difficulty: "Easy",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/sum-of-all-nodes-of-binary-tree/"
    },
    order: 9
  },

  // 🟡 Medium Level
  {
    id: 184,
    title: "Diameter of Binary Tree",
    topic: "Binary Tree",
    pattern: "Recursion",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/diameter-of-binary-tree/",
      gfg: "https://www.geeksforgeeks.org/diameter-of-a-binary-tree/"
    },
    order: 10
  },
  {
    id: 185,
    title: "Lowest Common Ancestor (LCA)",
    topic: "Binary Tree",
    pattern: "Binary Tree Queries",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/",
      gfg: "https://www.geeksforgeeks.org/lowest-common-ancestor-in-a-binary-tree/"
    },
    order: 11
  },
  {
    id: 186,
    title: "Check if Binary Tree is Balanced",
    topic: "Binary Tree",
    pattern: "Recursion",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/balanced-binary-tree/",
      gfg: "https://www.geeksforgeeks.org/how-to-determine-if-a-binary-tree-is-balanced/"
    },
    order: 12
  },
  {
    id: 187,
    title: "Check if Binary Tree is Symmetric",
    topic: "Binary Tree",
    pattern: "Recursion",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/symmetric-tree/",
      gfg: "https://www.geeksforgeeks.org/check-mirror-inverse-tree/"
    },
    order: 13
  },
  {
    id: 188,
    title: "Maximum Depth of Binary Tree",
    topic: "Binary Tree",
    pattern: "Recursion",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/maximum-depth-of-binary-tree/",
      gfg: "https://www.geeksforgeeks.org/write-a-c-program-to-find-the-maximum-depth-or-height-of-a-tree/"
    },
    order: 14
  },
  {
    id: 189,
    title: "Minimum Depth of Binary Tree",
    topic: "Binary Tree",
    pattern: "Recursion",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/minimum-depth-of-binary-tree/",
      gfg: "https://www.geeksforgeeks.org/find-minimum-depth-of-a-binary-tree/"
    },
    order: 15
  },
  {
    id: 190,
    title: "Count Leaf Nodes",
    topic: "Binary Tree",
    pattern: "Recursion",
    difficulty: "Medium",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/count-leaf-nodes-in-a-binary-tree/"
    },
    order: 16
  },
  {
    id: 191,
    title: "Sum of Left Leaves",
    topic: "Binary Tree",
    pattern: "Recursion",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/sum-of-left-leaves/",
      gfg: "https://www.geeksforgeeks.org/sum-of-left-leaves-of-a-binary-tree/"
    },
    order: 17
  },
  {
    id: 192,
    title: "Path Sum (Root to Leaf)",
    topic: "Binary Tree",
    pattern: "Recursion",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/path-sum/",
      gfg: "https://www.geeksforgeeks.org/root-to-leaf-path-sum-equal-to-a-given-number/"
    },
    order: 18
  },

  // 🔴 Hard Level
  {
    id: 193,
    title: "Binary Tree Maximum Path Sum",
    topic: "Binary Tree",
    pattern: "Recursion / DP",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/binary-tree-maximum-path-sum/",
      gfg: "https://www.geeksforgeeks.org/find-maximum-path-sum-in-a-binary-tree/"
    },
    order: 19
  },
  {
    id: 194,
    title: "Serialize and Deserialize Binary Tree",
    topic: "Binary Tree",
    pattern: "Tree Serialization",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/serialize-and-deserialize-binary-tree/",
      gfg: "https://www.geeksforgeeks.org/serialize-deserialize-binary-tree/"
    },
    order: 20
  },
  {
    id: 195,
    title: "Construct Binary Tree from Preorder & Inorder",
    topic: "Binary Tree",
    pattern: "Tree Construction",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/",
      gfg: "https://www.geeksforgeeks.org/construct-tree-from-given-inorder-and-preorder-traversal/"
    },
    order: 21
  },
  {
    id: 196,
    title: "Construct Binary Tree from Postorder & Inorder",
    topic: "Binary Tree",
    pattern: "Tree Construction",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/",
      gfg: "https://www.geeksforgeeks.org/construct-tree-from-given-inorder-and-postorder-traversal/"
    },
    order: 22
  },
  {
    id: 197,
    title: "Convert Sorted Array to BST",
    topic: "Binary Tree",
    pattern: "Tree Construction",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/",
      gfg: "https://www.geeksforgeeks.org/sorted-array-to-balanced-bst/"
    },
    order: 23
  },
  {
    id: 198,
    title: "Flatten Binary Tree to Linked List",
    topic: "Binary Tree",
    pattern: "Tree Flattening",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/flatten-binary-tree-to-linked-list/",
      gfg: "https://www.geeksforgeeks.org/flatten-binary-tree-to-linked-list/"
    },
    order: 24
  },
  {
    id: 199,
    title: "Find Duplicate Subtrees",
    topic: "Binary Tree",
    pattern: "Recursion / Hashing",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/find-duplicate-subtrees/",
      gfg: "https://www.geeksforgeeks.org/find-duplicate-subtrees-in-binary-tree/"
    },
    order: 25
  },

  // ============================= Graph ===========================

  // 🟢 Easy Level
  {
    id: 200,
    title: "Graph Representation (Adjacency Matrix & List)",
    topic: "Graph",
    pattern: "Representation",
    difficulty: "Easy",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/graph-and-its-representations/"
    },
    order: 1
  },
  {
    id: 201,
    title: "DFS Traversal (Recursive)",
    topic: "Graph",
    pattern: "DFS",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/number-of-islands/",
      gfg: "https://www.geeksforgeeks.org/depth-first-search-or-dfs-for-a-graph/"
    },
    order: 2
  },
  {
    id: 202,
    title: "BFS Traversal",
    topic: "Graph",
    pattern: "BFS",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/binary-tree-level-order-traversal/",
      gfg: "https://www.geeksforgeeks.org/breadth-first-search-or-bfs-for-a-graph/"
    },
    order: 3
  },
  {
    id: 203,
    title: "Count Connected Components",
    topic: "Graph",
    pattern: "DFS",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/number-of-connected-components-in-an-undirected-graph/",
      gfg: "https://www.geeksforgeeks.org/find-number-of-islands/"
    },
    order: 4
  },
  {
    id: 204,
    title: "Detect Cycle in Undirected Graph",
    topic: "Graph",
    pattern: "DFS",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/graph-valid-tree/",
      gfg: "https://www.geeksforgeeks.org/detect-cycle-in-an-undirected-graph/"
    },
    order: 5
  },
  {
    id: 205,
    title: "Detect Cycle in Directed Graph",
    topic: "Graph",
    pattern: "DFS",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/course-schedule/",
      gfg: "https://www.geeksforgeeks.org/detect-cycle-in-a-graph/"
    },
    order: 6
  },
  {
    id: 206,
    title: "Check Bipartite Graph",
    topic: "Graph",
    pattern: "BFS",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/is-graph-bipartite/",
      gfg: "https://www.geeksforgeeks.org/bipartite-graph/"
    },
    order: 7
  },
  {
    id: 207,
    title: "Count Islands (Grid as Graph)",
    topic: "Graph",
    pattern: "DFS",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/number-of-islands/",
      gfg: "https://www.geeksforgeeks.org/find-number-of-islands/"
    },
    order: 8
  },
  {
    id: 208,
    title: "Find Mother Vertex",
    topic: "Graph",
    pattern: "DFS",
    difficulty: "Easy",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/find-a-mother-vertex-in-a-graph/"
    },
    order: 9
  },

  // 🟡 Medium Level
  {
    id: 209,
    title: "Topological Sort (DFS & BFS / Kahn’s Algorithm)",
    topic: "Graph",
    pattern: "Topological Sort",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/course-schedule-ii/",
      gfg: "https://www.geeksforgeeks.org/topological-sorting/"
    },
    order: 10
  },
  {
    id: 210,
    title: "Shortest Path in Unweighted Graph",
    topic: "Graph",
    pattern: "BFS",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/shortest-path-in-binary-matrix/",
      gfg: "https://www.geeksforgeeks.org/shortest-path-unweighted-graph/"
    },
    order: 11
  },
  {
    id: 211,
    title: "Dijkstra’s Algorithm",
    topic: "Graph",
    pattern: "Greedy / Priority Queue",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/network-delay-time/",
      gfg: "https://www.geeksforgeeks.org/dijkstras-shortest-path-algorithm-greedy-approach/"
    },
    order: 12
  },
  {
    id: 212,
    title: "Bellman-Ford Algorithm",
    topic: "Graph",
    pattern: "Dynamic Programming",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/cheapest-flights-within-k-stops/",
      gfg: "https://www.geeksforgeeks.org/bellman-ford-algorithm-dp-23/"
    },
    order: 13
  },
  {
    id: 213,
    title: "Floyd Warshall Algorithm",
    topic: "Graph",
    pattern: "Dynamic Programming",
    difficulty: "Medium",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/floyd-warshall-algorithm-dp-16/"
    },
    order: 14
  },
  {
    id: 214,
    title: "Detect Cycle in Directed Graph using DFS",
    topic: "Graph",
    pattern: "DFS",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/course-schedule/",
      gfg: "https://www.geeksforgeeks.org/detect-cycle-in-a-graph/"
    },
    order: 15
  },
  {
    id: 215,
    title: "Clone Graph",
    topic: "Graph",
    pattern: "DFS",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/clone-graph/",
      gfg: "https://www.geeksforgeeks.org/clone-graph/"
    },
    order: 16
  },
  {
    id: 216,
    title: "Number of Distinct Islands",
    topic: "Graph",
    pattern: "DFS",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/number-of-distinct-islands/",
      gfg: "https://www.geeksforgeeks.org/number-of-distinct-islands/"
    },
    order: 17
  },
  {
    id: 217,
    title: "Minimum Spanning Tree (Prim / Kruskal)",
    topic: "Graph",
    pattern: "Greedy",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/connecting-cities-with-minimum-cost/",
      gfg: "https://www.geeksforgeeks.org/prims-and-kruskals-minimum-spanning-tree-algorithms/"
    },
    order: 18
  },

  // 🔴 Hard Level
  {
    id: 218,
    title: "Critical Connections in a Network (Tarjan’s Algorithm)",
    topic: "Graph",
    pattern: "DFS",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/critical-connections-in-a-network/",
      gfg: "https://www.geeksforgeeks.org/bridge-in-a-graph/"
    },
    order: 19
  },
  {
    id: 219,
    title: "Bridges in a Graph",
    topic: "Graph",
    pattern: "DFS",
    difficulty: "Hard",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/bridge-in-a-graph/"
    },
    order: 20
  },
  {
    id: 220,
    title: "Articulation Points",
    topic: "Graph",
    pattern: "DFS",
    difficulty: "Hard",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/articulation-points-or-cut-vertices-in-a-graph/"
    },
    order: 21
  },
  {
    id: 221,
    title: "Word Ladder (BFS on Graph)",
    topic: "Graph",
    pattern: "BFS",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/word-ladder/",
      gfg: "https://www.geeksforgeeks.org/word-ladder-problem/"
    },
    order: 22
  },
  {
    id: 222,
    title: "Alien Dictionary (Topological Sort)",
    topic: "Graph",
    pattern: "Topological Sort",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/alien-dictionary/",
      gfg: "https://www.geeksforgeeks.org/alien-dictionary/"
    },
    order: 23
  },
  {
    id: 223,
    title: "Minimum Height Trees",
    topic: "Graph",
    pattern: "Tree / BFS",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/minimum-height-trees/",
      gfg: "https://www.geeksforgeeks.org/minimum-height-trees/"
    },
    order: 24
  },
  {
    id: 224,
    title: "Traveling Salesman Problem (TSP) DP + Bitmask",
    topic: "Graph",
    pattern: "DP + Bitmask",
    difficulty: "Hard",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/traveling-salesman-problem-set-1/"
    },
    order: 25
  },

  //========================== Sliding Window =========================

   // 🟢 Easy Level
  {
    id: 225,
    title: "Maximum Sum Subarray of Size K",
    topic: "Sliding Window",
    pattern: "Fixed Window / Sum",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/maximum-average-subarray-i/",
      gfg: "https://www.geeksforgeeks.org/maximum-sum-subarray-of-size-k/"
    },
    order: 1
  },
  {
    id: 226,
    title: "Minimum Sum Subarray of Size K",
    topic: "Sliding Window",
    pattern: "Fixed Window / Sum",
    difficulty: "Easy",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/minimum-sum-subarray-size-k/"
    },
    order: 2
  },
  {
    id: 227,
    title: "Average of All Subarrays of Size K",
    topic: "Sliding Window",
    pattern: "Fixed Window / Average",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/maximum-average-subarray-i/",
      gfg: "https://www.geeksforgeeks.org/average-of-all-subarrays-of-size-k/"
    },
    order: 3
  },
  {
    id: 228,
    title: "Maximum of All Subarrays of Size K (Brute Force)",
    topic: "Sliding Window",
    pattern: "Fixed Window / Maximum",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/sliding-window-maximum/",
      gfg: "https://www.geeksforgeeks.org/maximum-of-all-subarrays-of-size-k/"
    },
    order: 4
  },
  {
    id: 229,
    title: "Check Subarray with Given Sum (Fixed Window)",
    topic: "Sliding Window",
    pattern: "Fixed Window / Sum",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/subarray-sum-equals-k/",
      gfg: "https://www.geeksforgeeks.org/find-subarray-with-given-sum/"
    },
    order: 5
  },
  {
    id: 230,
    title: "Count Occurrences of Anagram in String",
    topic: "Sliding Window",
    pattern: "Fixed Window / Hashing",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/find-all-anagrams-in-a-string/",
      gfg: "https://www.geeksforgeeks.org/count-occurrences-of-anagrams/"
    },
    order: 6
  },
  {
    id: 231,
    title: "Longest Substring with K Distinct Characters",
    topic: "Sliding Window",
    pattern: "Variable Window / HashMap",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/",
      gfg: "https://www.geeksforgeeks.org/longest-substring-k-unique-characters/"
    },
    order: 7
  },
  {
    id: 232,
    title: "Smallest Subarray with Sum ≥ S",
    topic: "Sliding Window",
    pattern: "Variable Window / Sum",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/minimum-size-subarray-sum/",
      gfg: "https://www.geeksforgeeks.org/smallest-subarray-with-sum-greater-than-x/"
    },
    order: 8
  },
  {
    id: 233,
    title: "Maximum Average Subarray II",
    topic: "Sliding Window",
    pattern: "Variable Window / Average",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/maximum-average-subarray-ii/",
      gfg: "https://www.geeksforgeeks.org/maximum-average-subarray-ii/"
    },
    order: 9
  },

  // 🟡 Medium Level
  {
    id: 234,
    title: "Longest Substring Without Repeating Characters",
    topic: "Sliding Window",
    pattern: "Variable Window / HashMap",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/longest-substring-without-repeating-characters/",
      gfg: "https://www.geeksforgeeks.org/longest-substring-without-repeating-characters/"
    },
    order: 10
  },
  {
    id: 235,
    title: "Sliding Window Maximum (Optimized using Deque)",
    topic: "Sliding Window",
    pattern: "Deque / Sliding Window",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/sliding-window-maximum/",
      gfg: "https://www.geeksforgeeks.org/sliding-window-maximum-maximum-of-all-subarrays-of-size-k/"
    },
    order: 11
  },
  {
    id: 236,
    title: "Permutation in String",
    topic: "Sliding Window",
    pattern: "Variable Window / HashMap",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/permutation-in-string/",
      gfg: "https://www.geeksforgeeks.org/check-if-string-contains-permutation-of-another-string/"
    },
    order: 12
  },
  {
    id: 237,
    title: "Count Occurrences of Anagrams",
    topic: "Sliding Window",
    pattern: "Variable Window / HashMap",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/find-all-anagrams-in-a-string/",
      gfg: "https://www.geeksforgeeks.org/count-occurrences-of-anagrams/"
    },
    order: 13
  },
  {
    id: 238,
    title: "Longest Substring with At Most K Repeating Characters",
    topic: "Sliding Window",
    pattern: "Variable Window / HashMap",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/longest-substring-with-at-least-k-repeating-characters/",
      gfg: "https://www.geeksforgeeks.org/longest-substring-with-at-least-k-repeating-characters/"
    },
    order: 14
  },
  {
    id: 239,
    title: "Fruit Into Baskets / At Most Two Distinct",
    topic: "Sliding Window",
    pattern: "Variable Window / HashMap",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/fruit-into-baskets/",
      gfg: "https://www.geeksforgeeks.org/longest-substring-with-at-most-2-distinct-characters/"
    },
    order: 15
  },
  {
    id: 240,
    title: "Maximum Sum Subarray of Size K (Sliding Window)",
    topic: "Sliding Window",
    pattern: "Fixed Window / Sum",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/minimum-size-subarray-sum/",
      gfg: "https://www.geeksforgeeks.org/maximum-sum-subarray-of-size-k/"
    },
    order: 16
  },
  {
    id: 241,
    title: "Longest Subarray with Ones after K Zero Flips",
    topic: "Sliding Window",
    pattern: "Variable Window / Binary Array",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/max-consecutive-ones-iii/",
      gfg: "https://www.geeksforgeeks.org/longest-subarray-with-1s-after-flipping-k-0s/"
    },
    order: 17
  },
  {
    id: 242,
    title: "Smallest Window Containing All Characters",
    topic: "Sliding Window",
    pattern: "Variable Window / HashMap",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/minimum-window-substring/",
      gfg: "https://www.geeksforgeeks.org/find-the-smallest-window-in-a-string-containing-all-characters-of-another-string/"
    },
    order: 18
  },

  // 🔴 Hard Level
  {
    id: 243,
    title: "Maximum of Minimum for Every Window Size",
    topic: "Sliding Window",
    pattern: "Deque / Stack",
    difficulty: "Hard",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/maximum-of-minimum-for-every-window-size-in-a-given-array/"
    },
    order: 19
  },
  {
    id: 244,
    title: "Sliding Window Median",
    topic: "Sliding Window",
    pattern: "Heap / Deque",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/sliding-window-median/",
      gfg: "https://www.geeksforgeeks.org/sliding-window-median/"
    },
    order: 20
  },
  {
    id: 245,
    title: "Longest Subarray with Sum K",
    topic: "Sliding Window",
    pattern: "HashMap / Prefix Sum",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/subarray-sum-equals-k/",
      gfg: "https://www.geeksforgeeks.org/longest-subarray-with-sum-k/"
    },
    order: 21
  },
  {
    id: 246,
    title: "Max Consecutive Ones II",
    topic: "Sliding Window",
    pattern: "Variable Window / Binary Array",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/max-consecutive-ones-ii/",
      gfg: "https://www.geeksforgeeks.org/longest-subarray-with-at-most-one-zero-flipped/"
    },
    order: 22
  },
  {
    id: 247,
    title: "Smallest Subarray with All Occurrences",
    topic: "Sliding Window",
    pattern: "HashMap / Variable Window",
    difficulty: "Hard",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/smallest-subarray-with-all-occurrences-of-most-frequent-element/"
    },
    order: 23
  },
  {
    id: 248,
    title: "Maximum Sum Circular Subarray",
    topic: "Sliding Window",
    pattern: "Kadane / Circular",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/maximum-sum-circular-subarray/",
      gfg: "https://www.geeksforgeeks.org/maximum-circular-subarray-sum/"
    },
    order: 24
  },
  {
    id: 249,
    title: "Longest Substring with At Most K Distinct Characters (Optimized)",
    topic: "Sliding Window",
    pattern: "Variable Window / HashMap",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/longest-substring-with-at-most-k-distinct-characters/",
      gfg: "https://www.geeksforgeeks.org/longest-substring-with-k-unique-characters/"
    },
    order: 25
  },

  // ============================ DP ===============================

  // 🟢 Easy Level
  {
    id: 250,
    title: "Fibonacci Number",
    topic: "Dynamic Programming",
    pattern: "Recursion → Memoization / Tabulation",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/fibonacci-number/",
      gfg: "https://www.geeksforgeeks.org/fibonacci-number-using-dp/"
    },
    order: 1
  },
  {
    id: 251,
    title: "Climbing Stairs",
    topic: "Dynamic Programming",
    pattern: "1D DP / Recurrence",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/climbing-stairs/",
      gfg: "https://www.geeksforgeeks.org/count-ways-reach-nth-stair/"
    },
    order: 2
  },
  {
    id: 252,
    title: "House Robber I (1D DP)",
    topic: "Dynamic Programming",
    pattern: "1D DP / Max Sum",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/house-robber/",
      gfg: "https://www.geeksforgeeks.org/maximum-sum-without-adjacent-elements/"
    },
    order: 3
  },
  {
    id: 253,
    title: "Coin Change (Minimum Coins)",
    topic: "Dynamic Programming",
    pattern: "1D / DP on amount",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/coin-change/",
      gfg: "https://www.geeksforgeeks.org/minimum-number-of-coins-that-make-a-change/"
    },
    order: 4
  },
  {
    id: 254,
    title: "Maximum Subarray Sum (Kadane’s Algorithm)",
    topic: "Dynamic Programming",
    pattern: "1D DP / Kadane",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/maximum-subarray/",
      gfg: "https://www.geeksforgeeks.org/largest-sum-contiguous-subarray/"
    },
    order: 5
  },
  {
    id: 255,
    title: "Longest Increasing Subsequence (LIS)",
    topic: "Dynamic Programming",
    pattern: "1D DP / Subsequence",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/longest-increasing-subsequence/",
      gfg: "https://www.geeksforgeeks.org/longest-increasing-subsequence-dp-3/"
    },
    order: 6
  },
  {
    id: 256,
    title: "Longest Common Subsequence (LCS)",
    topic: "Dynamic Programming",
    pattern: "2D DP / Strings",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/longest-common-subsequence/",
      gfg: "https://www.geeksforgeeks.org/longest-common-subsequence-dp-4/"
    },
    order: 7
  },
  {
    id: 257,
    title: "Minimum Path Sum in Grid",
    topic: "Dynamic Programming",
    pattern: "2D DP / Grid",
    difficulty: "Easy",
    links: {
      leetcode: "https://leetcode.com/problems/minimum-path-sum/",
      gfg: "https://www.geeksforgeeks.org/min-cost-path-dp-6/"
    },
    order: 8
  },
  {
    id: 258,
    title: "Frog Jump / Frog Problem",
    topic: "Dynamic Programming",
    pattern: "1D DP / Recursion",
    difficulty: "Easy",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/frog-jump-dp-1/"
    },
    order: 9
  },

  // 🟡 Medium Level
  {
    id: 259,
    title: "Edit Distance",
    topic: "Dynamic Programming",
    pattern: "2D DP / Strings",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/edit-distance/",
      gfg: "https://www.geeksforgeeks.org/edit-distance-dp-5/"
    },
    order: 10
  },
  {
    id: 260,
    title: "0-1 Knapsack Problem",
    topic: "Dynamic Programming",
    pattern: "2D DP / Knapsack",
    difficulty: "Medium",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/0-1-knapsack-problem-dp-10/"
    },
    order: 11
  },
  {
    id: 261,
    title: "Subset Sum Problem",
    topic: "Dynamic Programming",
    pattern: "2D DP / Sum",
    difficulty: "Medium",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/subset-sum-problem-dp-25/"
    },
    order: 12
  },
  {
    id: 262,
    title: "Target Sum Problem",
    topic: "Dynamic Programming",
    pattern: "2D DP / Sum",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/target-sum/",
      gfg: "https://www.geeksforgeeks.org/target-sum-dp-26/"
    },
    order: 13
  },
  {
    id: 263,
    title: "House Robber II (Circular Houses)",
    topic: "Dynamic Programming",
    pattern: "1D DP / Circular Array",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/house-robber-ii/",
      gfg: "https://www.geeksforgeeks.org/house-robber-ii-dp-27/"
    },
    order: 14
  },
  {
    id: 264,
    title: "Decode Ways",
    topic: "Dynamic Programming",
    pattern: "1D DP / Strings",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/decode-ways/",
      gfg: "https://www.geeksforgeeks.org/decode-ways-dp-28/"
    },
    order: 15
  },
  {
    id: 265,
    title: "Maximum Product Subarray",
    topic: "Dynamic Programming",
    pattern: "1D DP / Kadane Variant",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/maximum-product-subarray/",
      gfg: "https://www.geeksforgeeks.org/maximum-product-subarray/"
    },
    order: 16
  },
  {
    id: 266,
    title: "Unique Paths in Grid",
    topic: "Dynamic Programming",
    pattern: "2D DP / Grid",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/unique-paths/",
      gfg: "https://www.geeksforgeeks.org/unique-paths-in-a-grid-dp-29/"
    },
    order: 17
  },
  {
    id: 267,
    title: "Partition Equal Subset Sum",
    topic: "Dynamic Programming",
    pattern: "2D DP / Subset Sum",
    difficulty: "Medium",
    links: {
      leetcode: "https://leetcode.com/problems/partition-equal-subset-sum/",
      gfg: "https://www.geeksforgeeks.org/partition-equal-subset-sum-dp-30/"
    },
    order: 18
  },

  // 🔴 Hard Level
  {
    id: 268,
    title: "Longest Palindromic Subsequence",
    topic: "Dynamic Programming",
    pattern: "2D DP / Strings",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/longest-palindromic-subsequence/",
      gfg: "https://www.geeksforgeeks.org/longest-palindromic-subsequence-dp-31/"
    },
    order: 19
  },
  {
    id: 269,
    title: "Longest Palindromic Substring",
    topic: "Dynamic Programming",
    pattern: "2D DP / Strings",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/longest-palindromic-substring/",
      gfg: "https://www.geeksforgeeks.org/longest-palindromic-substring-set-1/"
    },
    order: 20
  },
  {
    id: 270,
    title: "Minimum Cost to Reach End (Matrix / Grid)",
    topic: "Dynamic Programming",
    pattern: "2D DP / Grid",
    difficulty: "Hard",
    links: {
      leetcode: "",
      gfg: "https://www.geeksforgeeks.org/min-cost-path-dp-32/"
    },
    order: 21
  },
  {
    id: 271,
    title: "Word Break Problem",
    topic: "Dynamic Programming",
    pattern: "1D DP / Strings",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/word-break/",
      gfg: "https://www.geeksforgeeks.org/word-break-problem-dp-33/"
    },
    order: 22
  },
  {
    id: 272,
    title: "Burst Balloons (DP on Intervals)",
    topic: "Dynamic Programming",
    pattern: "DP on Intervals",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/burst-balloons/",
      gfg: "https://www.geeksforgeeks.org/burst-balloons-dp-34/"
    },
    order: 23
  },
  {
    id: 273,
    title: "Interleaving String",
    topic: "Dynamic Programming",
    pattern: "2D DP / Strings",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/interleaving-string/",
      gfg: "https://www.geeksforgeeks.org/interleaving-string-dp-35/"
    },
    order: 24
  },
  {
    id: 274,
    title: "Palindrome Partitioning II (Minimum Cuts)",
    topic: "Dynamic Programming",
    pattern: "2D DP / Strings",
    difficulty: "Hard",
    links: {
      leetcode: "https://leetcode.com/problems/palindrome-partitioning-ii/",
      gfg: "https://www.geeksforgeeks.org/palindrome-partitioning-set-2/"
    },
    order: 25
  }
];
