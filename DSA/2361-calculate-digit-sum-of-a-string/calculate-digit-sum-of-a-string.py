class Solution(object):
    def digitSum(self, s, k):
        while len(s) > k:
            result = ''
            for i in range(0, len(s), k):
                total = 0
                a = s[i:i+k]
                for j in a:
                    total += int(j)
                result += str(total)
            s = result
        return s




