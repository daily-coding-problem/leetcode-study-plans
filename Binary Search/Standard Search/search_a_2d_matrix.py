# https://leetcode.com/problems/search-a-2d-matrix

import unittest
from typing import List

# 'bisect_left' can be used here, but requires flattening the matrix first
# from bisect import bisect_left
#
# def search_matrix(matrix: List[List[int]], target: int) -> bool:
#     if not matrix or not matrix[0]:
#         return False
#
#     # Flatten the matrix
#     flat_list = [element for row in matrix for element in row]
#
#     # Use bisect_left to find the insertion point
#     index = bisect_left(flat_list, target)
#
#     # Check if the target is actually at the found index
#     return index < len(flat_list) and flat_list[index] == target


def search_matrix(matrix: List[List[int]], target: int) -> bool:
    n = len(matrix)
    m = len(matrix[0])

    rows = n
    cols = m

    left = 0
    right = (rows * cols) - 1

    while left <= right:
        mid = (left + right) // 2

        row = mid // cols
        col = mid % cols

        if matrix[row][col] == target:
            return True

        if matrix[row][col] < target:
            left = mid + 1
        else:
            right = mid - 1

    return False


class Test(unittest.TestCase):
    def test_search_matrix(self):
        self.assertTrue(
            search_matrix([[1, 2, 4, 8], [10, 11, 12, 13], [14, 20, 30, 40]], 10)
        )
        self.assertFalse(
            search_matrix([[1, 2, 4, 8], [10, 11, 12, 13], [14, 20, 30, 40]], 15)
        )

    # The example matrix from the problem page linked at the top of this file.
    def test_example_matrix(self):
        matrix = [[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]]

        self.assertTrue(search_matrix(matrix, 3))
        self.assertTrue(search_matrix(matrix, 60))
        self.assertFalse(search_matrix(matrix, 13))
        self.assertFalse(search_matrix(matrix, 61))

    # The problem allows any row and column count from 1 to 100.
    def test_more_rows_than_columns(self):
        self.assertTrue(search_matrix([[1], [3]], 3))
        self.assertFalse(search_matrix([[1], [3]], 2))
