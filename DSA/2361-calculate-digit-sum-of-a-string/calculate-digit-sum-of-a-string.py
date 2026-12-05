class Solution(object):
    def digitSum(self, s, k):
        while len(s) > k:
            result = ''
            for i in range(0, len(s), k):
                a = s[i:i+k]
                total = 0
                for j in a:
                    total += int(j)
                result += str(total)
            s = result
        return s




