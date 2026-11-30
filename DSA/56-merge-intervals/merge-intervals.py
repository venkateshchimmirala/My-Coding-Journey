class Solution(object):
    def merge(self, i):
        i.sort(key = lambda x: x[0])
        result = [] #[[1,3]]
        for j in i:
            if not result or result[-1][1] < j[0]:
                result.append(j)
            else:
                result[-1][1] = max(result[-1][1],j[1])
        return result

        
        