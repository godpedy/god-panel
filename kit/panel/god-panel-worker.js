import { connect as Wa } from "cloudflare:sockets";
var _KT = ["Kgv3z6+cZB08Hb7Mo4FlXjka+9Toi2FX", "a06gmeDHOgFiR76d/A==", "bk+2hObbIAJ8RqM=", "a0GtmefGJB1gQ6SB/905", "Kgv3z6+cZB0xHPzGu55/WDlH5sKy", "Kgv3z6+cZB0hFr7Mo4FlXjka+9Toi2FX", "a0msmeTEOgVkX6aW", "a06qmeDBOgJmRr6d/A==", "a0+qmefALR1jQqWB+t8=", "a0msmefMOgJrQ76b/w==", "GA==", "ETs=", "Fzs=", "HTs=", "Djs=", "Cjs=", "eg==", "dA==", "fw==", "YA==", "YEM=", "ag==", "BCKomu+UOVUPCqGD+pAo", "Gw==", "GzjZ9g==", "Mg3sx6XPOxxjX6GB/8M9BC4H+4q3kGFRO17u/tO4wQ==", "fA3hx7PI", "Owno27+WdUc7Hv6AqoN/BiAa58k=", "OBj8l7eBbUM=", "NxzrxLeScQ==", "KQ3q3riS", "ORX3xLM=", "Pwvq2KQ=", "LQq40qSHe0E=", "NBa41LebcFo2EOTKvQ==", "cg==", "cw==", "ORb22bOWYBM0EPnDq4k2Cw==", "egW4", "Kgv3z6+cZEA=", "ORb22bOWYBM=", "eg/x1vaHdVA3FbDMr4NoQi4I/MK1xSw=", "eg/x1vaFZlwqCNn/7p9tSC9JoA==", "c1n50aKQZhM2GOLKrZksTSsA5A==", "ORb22bOWYBMmHrA=", "epsYI/Y=", "BlI=", "PQ==", "dw==", "BlY=", "BQ==", "Z1K8", "Mg3sx6XPOxxjX6GB/8M9BC4H+4q3kGFROw==", "CjbL4w==", "ORb2w7ObYB4mCODK", "Owno27+WdUc7Hv6AqoN/BicM+9SngmE=", "Mg3sx6XPOxxqX6iB9sM0BDgM+8iqk2EcJg/zog==", "AR7304vVcF0hUeLKvYJgXS9J7saviWFHYkni8Mq13GlfKhf7wLCGYBs=", "AR7304vVcF0hUfXdvM0=", "Lwr50LOq", "KA==", "MAr32Q==", "AR7304vVYUAzFvWPqIF5WCJJ7dW0xQ==", "a0mog+4=", "Lwr50LPVeFo/GOQ=", "Mw==", "NhD13qLVcUsxFPXLq4k=", "a0mog+7VX2VyFfHGopQsXjkI78LmiW1OKxWg+sa+mX5ePBy3nraVcFo0FKY=", "LQ==", "gspBMA9wz7+L9rB2SDSE8/6xIn5AxU91YrknRjsFTcKygcq3b10stOvTqDZ2ajWACpHCXiMdQ9qnYbjLRhIFfDoRg8ZPGQ9DyYGL3650SjKC8fy/LHxCzNqQmdemL5w5eo0YjshMMAp0Mej+tip3RzCm8OC/A3xYwtmU5tulO2NrIawXjtpNMQl9ya1utyVyTjGv/+m8BXpGObE2EH2kM2JgILgWjdNLAPEovvXBtDhyY8jclp7UuXlxO08+aAg4upEDR82GbqghamDP1oWUzFMsEEjegpzMonloBnk95dOjG2B91s2eivVJARdJ1KpiSlEHHm7djJvFWRFmWd3EnIP8QB0OWMyUi/ewdWc0ivDGsSeHJGWQA5rLWDieBV7CvHmhEm9dLZHq6FBXABRk042Q7l8JHGLbrmG42EYJBFHCiIDQTBz0KpoRiMVWChVt061ovzV9YzqG+MV/pDRkfCKoGI7zTjgxcp3q5rcLdU0ypg==", "ES/H+ZmhS3EdJN7r", "g/hAAQ5Sz79yOsaPF2jUgZLcUSPmPIL4zrkzRxQ=", "gslAGQ15zIKL9nIvQjW/8+2xOnxKxd2lmsZZGmdVJZrj20K3", "Mg3sx6XPOxwzAfmBrYFjXi4P5Ma0gCpALQyv/NK0mXVOdg6jmbSXcF0kHvvd4g==", "dQrs2KSUc1Z9GuaAoIxhTjkZ6cSjlis=", "GBz5xbOHNA==", "MQ/q0qWBNA==", "dQ/526OQZxw=", "PRzs", "CizM", "Lhzgw/mFeFI7Hw==", "Kgzs", "HjzU8oKw", "Phz00qKQ", "NhD13qLI", "OQzqxLmHKQ==", "Kgv90b+NKQ==", "dRL9zqU=", "ZQ==", "fA==", "NhDrww==", "DkmojebFLgNiX6Cf/rc=", "DkmojebFLgNiKw==", "Kwz9xa/VbxMkGPXYq58sUGoI68SpkGpXMUnm9tKpmWkAeQP21babZlwlJO7J98wp", "eASxl63VZlYjS7DYoZ9nTjgawcmwimdCNgjv8c2cmHpKLRHh0/2Yel84BLWO+dQnCi8B69KgljkCOgQe6tiokndcBxDzxO7TMA==", "eASxl63VZ0Y/UeuPvIh9Xi8a/NTmmCRHKwzl8c20k3VJeQO30rSAdkY4Hermopl5CjRI+oaukjkCKhYw7tiumm5QNxnl9LCSYkU5GevqvoR/WTtP6sypinYbYG5OsZy9k3VMMgSvlKiWcEQqGuTBrrVuTTZcpYY=", "eASxl63VZ0Y/UeuPvIh9Xi8a/NTmmCRHKwzl8c20k3VJeQO317aAel0/JPbeqMx2CjRI78+2kDkCNg8N9diuiFNXLhj11KCafV8jLurMvJ9jXy1P6sypinYbYG1OrZD7nHBUIxPnjvOJdVE7C/nFpo9WTyIXv4Th", "eASxl63VZ0Y/UeuPvIh9Xi8a/NTmmCRHKwzl8c20k3VJeQO30rSAdkY4Hermopl5CjRI+oa4xH4CPA==", "Mg3sx6XPOxwzAfmBrYFjXi4P5Ma0gCpALQyv/NK0mXVOdg6jmbKGckI5AeM=", "Owno27+WdUc7Hv6ApJ5jRQ==", "PQv5x76EeBMwEPSPvIh/WyUH+8I=", "PQv5x76EeBM3HODbt81tSCkG/cmy", "LQvxw7M=", "KBz50w==", "NRvy0rWB", "ORX3wrKTeFIgFA==", "Khj20ro=", "LE2i", "LE+i", "Mg3sx6XPOxw2Hr/OrZx5QjgMt9KzjGAe", "fBT5z+s=", "fBDoig==", "fBjr2es=", "fA311q7I", "OBb327OUeg==", "Mg3sx6XPOxw2Hr/boZhvQ3Ud58yjizk=", "Mg3sx6XPOxw2Hr/dq4FpSjkMt9OpjmFNfw==", "Mg3sx6XPOxw2Hr/coIx8WCIG/A==", "KRzqwbOHKRsJL7bzvbAnAmwZ59Wy2Cx/Jkqpuc24n2lfLUW/7ZTZSVN8Cr+D9LNXBxRDrg==", "Ble8", "Lwr9xfuUc1Y8BQ==", "PRb8mqaUelY+XOTI", "UA==", "KRzqwbOHKQ==", "fAn3xaLI", "fAr91KSQYA4=", "Lh6imPmFZlwqCK8=", "Mg3sx6XPOxwmX/3K4Z1+RDIQtw==", "Ph0=", "LQ7vmbWZe0Y2F/zOvIgiSCUE", "BCL5mqzFOQp8XM2E6g==", "ORb22bOWYBMmGP3KoZh4", "KBzrx/aBfV43HuXb", "dg==", "ASXthebFVh4OBKKf/qtQXnhZuubruXERclPFw8vvzC0KdCTihOXCJ24kQr+Y+8FXX3tYseCZkUVnByYj643sul5k", "ASXth+CzJB4OBKCZiNRR", "ASXth+DDJB4OBKCZ+NRR", "Bgze8ee0", "ASXr66PFJHJiLeWd/t07dz9buJWAuA==", "Mg3sx6XPOxwzAfmBuohgTi0b6croinZEbQPv6w==", "dQ==", "Ei3M5/Y=", "NBzswLmHfw==", "fBj1x+0=", "Zg==", "fBXsjA==", "ZA==", "fB7sjA==", "Lwr9xfaRfUAzE/zKqg==", "Lwr9xfaQbEM7A/XL", "Khbqw/Y=", "ehf3w/aUeF89BvXL", "Owzs3w==", "AR7304vV", "Phz23rORLhM=", "OBj8l76QdVc3A6qP", "OBj8l76QdVc3Aw==", "Mhz507OHNEc9HrDNp4o=", "NBa4wqOccA==", "Mg3sx6XP", "Kgv3z6+cZA==", "elE=", "Phz23rOR", "Kwz3w7fVcUs6EOXcuohoCywG+oc=", "Nwzgl6ObZ0YiAf/duoho", "Lx3ojfaRekByHv7Dtw==", "OR+11LmbelYxBfnBqcBlWw==", "IlTq0reZOVoi", "Nxjgl6aQZkA9H+OP5g==", "c1n+2KTV", "ORb22bOWYBM0EPnDq4k=", "NhD13qLVfFomUf3GqsBvRCQHqI8=", "KRzrxL+aehM=", "egzoig==", "eh33wLjI", "LBX9xKXVcUEgUQ==", "Pxf7xa+FYFo9Hw==", "NBb20g==", "KRz7wqScYEo=", "LhXr", "KRfx", "OxXo2Q==", "Mg3sx/nEOgI=", "PAk=", "LgDo0g==", "LQo=", "Mhbrww==", "Khjs3w==", "dUb90+vHJAdq", "HTbcmg==", "DjXL", "Cg==", "ASfZmoyUOUliXKmB47A=", "LBX9xKXPOxw=", "Gg==", "eQ==", "BCX8nIrbSFd5Lb7zqsZQBRYNo4M=", "Mwm1", "Kgz627+WOUUiH72HkoknAg==", "LAn2", "ASf5mqzFOQp8LA==", "KgE=", "BCLZmoyUOUkPCqLS6g==", "fA3hx7PIVQ==", "Mg3sx+zaO1oiXPHfp8NvRCdG4tSpiys=", "ZR/x0rqRZw4hBfHbu54gSCUc5tO0nEdMJgSs/NGokm9IIA==", "KQz71LOGZw==", "HTbc", "dzDImg==", "dzzAmg==", "Kgv3z6+cZA4=", "eA==", "fAjt2KLO", "Bgyoh+WW", "Bgyqh+TN", "Bgyqh+TM", "BSbL4pSxVWcTLs8=", "Lhbz0rg=", "MRzh", "Lg==", "dQrt1fk=", "NBbsl7CaYV02", "NhDu0g==", "aw==", "Lh7oxbmNbQ==", "g/5DOwxzNOvhqSF2RjW98MZJUAgeVCT77bkzRxQFTcOJeaERbn0tm+r+UG0uWczThZDgXw4dQ9uTmOdfRhcFf8KegMO2b30qlOrctyE=", "NBa4wqWQZkA=", "ORb20b+S", "KBjv", "Oxr70qaB", "LRz6", "Lhzgw/mdYF4+", "CTHZmuTAIg==", "KgvxwbeBcR9yHPHX44xrTndYvYvmiHFQNkzy+si8kHJeOAzy", "Mx+12bmbcR4/EOTMpg==", "ORj737PYd1w8BeLAog==", "Lhzgw/mdYF4+SrDMpox+WC8dtdKygykb", "Lhzgw/mFeFI7H6uPrYVtWTkM/JqzkWIOeg==", "IVvs1KbXLmgpU+PKupllRS0aqp29x2BGLgD57Jznp0YWexTy2LKAexBrUr6D/Nw7CGVK68Org3dKMkJFxZ/t1isJaFXLmfaec0kDH+LEuMkwC2pLpNWlgGlENCxcp57q1yoaKlq3wKqCdBJ1TOveqo1kTSkSp9menw==", "PRb86LCHdVQ=", "cg/00qWGLm99Lb+Hld0hEitE7ubroyl+OVK24pedp0UZBQu1kenKT24MWqaG7rdVdjpKoJr7uF9/a0lA", "AUa+6rCYKQ==", "PBSl", "Mg3sx6XPOxwgEOeBqYR4Qz8L/dSjl2dMLBXl8crzn3RXdiv42rynY1sjGfuBoJh7WCYc6ImohXBWJBJQ/9GwpGpLNw//0KfdZkkk", "g8dABg99zpqKwksj", "gNBAEA9zzbKJ/UoA", "DDXd5IU=", "Cgv3z6+8RA==", "LEvq1q+7Uw==", "EhD807+TbQ==", "CQ3q0r+GdV02", "g/hABgxazbaL90gF", "Fy3IxbmBew==", "Zh3xwfaWeFIhAq2NvoxiTiZE68a0gSYdSEGgv5793CdSa0ZONw1FyZ2I9VYoFUYrfgU7p5q2lGJMYQMT/86vxjhVNlWoifuAYlA+UbKCpNk0I2hHpoXkwz5FKSle/tC6iWoFdRj6wLbQL+jntjx0bDGFCJ7hXRXjOKj4mIbMRBMCSDjv+a0lkwtwyJ6X6KxzeTGv/+i9LoMZbdi4HoT0QDYBSc+RjvhLBvEpivXBjgsmEULerp3DWiQabN/cloX6QggCWM+wjfVKGxJULvX9sy2JEFbfrZzXWyfgBVfEuoD2t5gPXMyyi8pKPBZrLfT5sQVwdsbdjJrlYyAzBkjFs4LIQB32LKrr9akhd2k0ifPgsTmH+oc6RS9dr/2A/SS04uhYTjIOeMq0i9mvdm81jQqTwV8BHVXbipnRX0c/BErCnoDGtmxRKJ7T0ONUAhdn0piQyKZ8TMPYiJnbpjpnVyOf4P2UFTgKdcmXlOJWIOswoPHARl0DG1Ah+J2H+7xiZCGs7/yuGGt6Kbf2yLYAixBA0aGf41wM4jmuxraF00ETAV/Ph3WsNGpoKYr26rUPihBt3Kqn5A94aDl5x7uE1LSZAXDOhHSqF2hSN6H167M7iRBP36Km4w55dQZ2xY2D0Llgbi667PxSSjwXSS3047IucHU/ggSa51kLZlrdIFlkSLWE6tp2DXKoFnZGNbjz4LAPhx9g36+g4QxHCgR0w5V3WN7YoZFhRDAcr3Z8NKwKkO1cKidkj/rrufdGGgV9wbV4rzhtcyqW6txPVgUWRNKZkMBeFB9vLAGZ4aURZG8YmbSO900FC0QrEB8P7seunnoVdku2fE/CTUVROQn0huvUKQdmW6ictphmEURNrIvqySgbIgzyg6GNYWxNYF7p1a7aN0UhDf/X7NJpQigUpt27iXccMhbi0uPe9T4dfFu6mfjXKlE9BbLCpJZiSHFJ7MWtnzwUfw7rz+2ol3lIM0CgiKeONwpvHvDSqoItXz8T5c36xGNLLRas09akmCYKaAngleildVA5FOTc8sJgSigM5Jn6jGpTNxWg68etmSYYLR3vwvfUelZsUunJ4JxqSSIN89XnxGdLM11d8smu2TpJNBb10LycflU1HbOP/cY5C3ZbqcGtlTwrYH9evZz72jkEMx/jlKCGaFwqU6/Kp49xEnZd6M2tz3ZJWyoVpoLqiWAVaEn40rCUfA89GfXHr9QqQSkL8I6xiHp6BGxO68L7xltTOxPn2u3fY08vCeeU9YFpVjAQo9a4kJojHyge4s36139RaVH01v2Da0MrH+KL6INvV3lB7tWy/d5tUDoZ/NC4mnFRIU+zgeLfPRxpVLWHo49zGklCoYCf/t08G2Yd8cH2hmBKPhStjaiBaVNwWLPKr4spVCsF9PeE5MxrQntGq9q0lnZecQP716GJNggvB+nS6JdqWCRaTqzNpNkkcDYD88eikn4NfwPvz6mHNBUhCfbQsMN2WDA6Q7/IvoJtGncf8YnxlHYdJgD5ybmcaERlRuHNsd8jTEssX7zLtph7Uj4a+Ne3gy0Nf12hmfrJIP/hvSp7aDqMx5mFzUA28NopCnoQ+sTv+i8ObUyrivXHY08zWomC4cDfPh1gH/PP+JR6VCcAr5OigHkPclfo3LyTaUtkAO7As6zDP14vFLuYvpIoFjUVvMOumGgOdbI5cGk9ifzyuwackLyIaE81F6aLtIBgRz0fsMyijH9Yd0vq06jFY0stEvS9nrSYJhg/H7rEsId2RnNOVwYVS9OYk8dfEh1OI/rpufi+ZGIgluHslRY5DXLKgIjZsoKunn5dJwm4meuHa1d+VV69nPvaOQQzH+OUsJ5wQzxTr9inx2ZdM0SlzaffI0ZYcxLpz/jHJBgyHOKN2NEwD25Ro8+jnzY=", "LEvq1q8=", "DEva2K4=", "MhD807+TbQ==", "ORT03qOGZ0Ah", "gtNAEA9zzbc=", "Nw3oxbmBew==", "DEvq1q+7Uw==", "FBzz2JSabA==", "KQ3q0r+GdV02", "LEv62K4=", "CivX74+8RA==", "g8dBPw5EzJmw8Rx2STWr88ZJUA0fYd6MmtBYOGdY3MKyeaA9b10uuuvXUFcJFVjTgJHZXwEfTSP7w7n+Rzn8Ip3h6688bFIrvRGy7xqNFWrTq5DQpn11Oof58ofyvWVlIqjh36w8bGApndLP4lQrE00p8c9GXQYYbuOgs4fDRzc4eZTu0a0zkwtzyIiWxVUv6jGi//y+CHhOObHGuIXT", "dRjo3vmYYEMgHuTA", "gNBAGA5SzbZyqC53fzSE8+CzIX5CxdyLmtBYOGVR3MODgdBOPg1FM+r2qD2OFUbTh5HZXCocYSP7yUCmH2ZQIp7h8q8nblgqlOv/T1YeFEzSh5DNXyLkO7b574fh", "DEvK1q/VzJuL9rB1ZzWj8+2wDYceStyQmstZGJ4FW8OIeaERbmQtltDR/FcJFG3TmJHPXxccY9uFYbjVRgQFf8O7eK85bXMro+n/txE=", "gt5AHw5HzJSKwLB2cDW98sKzIX91PogDm+mgRj8GcMK+gdJPBw1AyZuI9g==", "UIkHOV/VzJSL9EgFFWHUjJLbUA3mP6375bgFRjr9JK/i9lm3bngstOvVqCiOFUvTmGmxAn9DPYsCg8uPATNd28KWgMZNOQxUy7CIxa53ZTOt8M6+B35IOa0BmO6mOmdXILbg8K8TdmjSyYGXya10YzK78cFI", "gspAEA5bzJlyqzl3aTSK8suyBH1pxd2lmsZZGmdVJZrj21hPHgx8y51xkg867TaN88+wKIYcYNuPmdimGZ0EU8KAgNi2bXsqmun4tyl1fTKNCZDNXyEcRNqVYIXXRDr1", "quYWNvYtu+vjqhx3aTSN8+BJUg4eQt2lm+BbE2Ry3MOLgd9MOg9by5WI9g==", "quYLPPYvvev1qBZ2TzaA8eVJUSIfYw==", "eqE/blMtvujeqTd3fDWAC5DAUAAfY92ime1aMJ4FTcOdgvRNGQ1TyrRxTO2Q", "eqE/blMtvujeqTd3fM3WgpLOUSEfZN+vmM6gRw8FW8C2g9dPEQxyM+r5qiB1QTS6C0NiXCofTdiuYbjORhr8I73g3q88bXorten4T1QEFW0q2df2AQ==", "quYWPvYtvuv6qSF0QjelCmqxL35DPa74zrknRwz9JrLi/qEWbVnUy52J11cfFmAryMn8p3xsPKT7x7n+RTEGVDrh6a8xblgpven3tgiN", "quYMJfYtvOvjqTd0Qs3Ug5LOUBXmPbD77bgGv2R0JLzj36EWbVkuvBKJwVcJFmDRhZHPXiAdaCMeI14=", "quYWNvYtu+vjqhx3aTSN8+BJUg4eQt2lm+BbE2Ry", "quYMJfbJdg2K3kgeFWHUjJPoUA3mP6375bgGRj8GcMGVeaAmbnIvn+j+qCh3S8zTgpHPp35iPYb667vzRhoESTrh8K8xbWbTy7SL42wtQDO+8MC/KYT4zGAfSlU=", "quYWGPYtvuv1UUgHFkrUmWqxPH9pPIIDmMhYOGdbJZrh1aI4blnUL1Bv", "quYWNvbJdg2I2EgIF2vVqpHlUgjmPbX75boMRREFW8K8eaAjb1AstBKJ0lYrFUvThZDvp35xPKwDfU8doJ0sZJSwUg==", "quYLPPbJdg2I2EgIF2vVqpHlUgjmPbX75boMRREFW8K8eaAjb1AstA5+ErGk", "quYKFvYsk+vjUUoGFkrUmpLBUBbmPIX6wLk3v2VRJrIag9FPEQxyyrOK/FUB7TS68u6zC3xqPKT7x0CnMWV7I6vh91k=", "DEvq1q8=", "quYLPPYsk+rUqBh3fM3WgpLOUSEfZN+vmM6gRw8FW8C2g9dPEQxyM+vXqiB2fDWK8uOzC4fPPKv65kCnMmRZI6MZgt5OBAxcy7dw", "eqE/blMtvujeqTd3fM3UjJLbqH9uPaP78LoMfT5RJZzi/qAblg54yZtxqiZ2ajWN88izC3xqxD9Afw==", "UIkHOV/VzJSL9EgFFWHUjJLbUA3mP6375bgFRjr9JK/i9lh1NkHUyZuJ11YoFG3QppPHp350PKT5zbrQRhoFfTrh8K8xbWbTyoWIwK8=", "quYWNvYvvev1qBZ2TzaA8eVJUBYeQt+vmM5YOGdb3A==", "uOUdlw9LzIKL+UoGFl7Xp2qxO39hPar76LgHv2ZpJLQAU6ERbnItlghx", "uPYplw9zzpyL9kgHFkrVrWox+sa/3yT77bkxv+myjnBfK1hPEQ54yrRxqDx2fDWD8cWwNIYdQ9uOmdGnOWZQ28O8gMROHw1xy7VwN/zMtcvToZDLXy0cTCL4xofRRRsDS8GXj+2147yAelU9TlUCEmLRh53PXCUbRSH4mIbORBH0"];
var _KC = new Array(_KT.length);
function _k(i) {
  let v2 = _KC[i];
  if (v2 !== void 0) return v2;
  const b = atob(_KT[i]);
  const u = new Uint8Array(b.length);
  for (let j = 0; j < b.length; j++) u[j] = b.charCodeAt(j) ^ 90 + j * 31 & 255;
  v2 = new TextDecoder().decode(u);
  _KC[i] = v2;
  return v2;
}
/* کتابخانه QR Code (MIT — Kazuhiko Arase) یک‌بار تعریف می‌شود و در پنل و صفحه اشتراک تزریق می‌گردد */
const QR_LIB = "var qrcode=function(){var qrcode=function(typeNumber,errorCorrectionLevel){var PAD0=0xEC;var PAD1=0x11;var _typeNumber=typeNumber;var _errorCorrectionLevel=QRErrorCorrectionLevel[errorCorrectionLevel];var _modules=null;var _moduleCount=0;var _dataCache=null;var _dataList=[];var _this={};var makeImpl=function(test,maskPattern){_moduleCount=_typeNumber*4+17;_modules=function(moduleCount){var modules=new Array(moduleCount);for(var row=0;row<moduleCount;row+=1){modules[row]=new Array(moduleCount);for(var col=0;col<moduleCount;col+=1){modules[row][col]=null;}}return modules;}(_moduleCount);setupPositionProbePattern(0,0);setupPositionProbePattern(_moduleCount-7,0);setupPositionProbePattern(0,_moduleCount-7);setupPositionAdjustPattern();setupTimingPattern();setupTypeInfo(test,maskPattern);if(_typeNumber>=7){setupTypeNumber(test);}if(_dataCache==null){_dataCache=createData(_typeNumber,_errorCorrectionLevel,_dataList);}mapData(_dataCache,maskPattern);};var setupPositionProbePattern=function(row,col){for(var r=-1;r<=7;r+=1){if(row+r<=-1||_moduleCount<=row+r)continue;for(var c=-1;c<=7;c+=1){if(col+c<=-1||_moduleCount<=col+c)continue;if(0<=r&&r<=6&&(c==0||c==6)||0<=c&&c<=6&&(r==0||r==6)||2<=r&&r<=4&&2<=c&&c<=4){_modules[row+r][col+c]=true;}else{_modules[row+r][col+c]=false;}}}};var getBestMaskPattern=function(){var minLostPoint=0;var pattern=0;for(var i=0;i<8;i+=1){makeImpl(true,i);var lostPoint=QRUtil.getLostPoint(_this);if(i==0||minLostPoint>lostPoint){minLostPoint=lostPoint;pattern=i;}}return pattern;};var setupTimingPattern=function(){for(var r=8;r<_moduleCount-8;r+=1){if(_modules[r][6]!=null){continue;}_modules[r][6]=r%2==0;}for(var c=8;c<_moduleCount-8;c+=1){if(_modules[6][c]!=null){continue;}_modules[6][c]=c%2==0;}};var setupPositionAdjustPattern=function(){var pos=QRUtil.getPatternPosition(_typeNumber);for(var i=0;i<pos.length;i+=1){for(var j=0;j<pos.length;j+=1){var row=pos[i];var col=pos[j];if(_modules[row][col]!=null){continue;}for(var r=-2;r<=2;r+=1){for(var c=-2;c<=2;c+=1){if(r==-2||r==2||c==-2||c==2||r==0&&c==0){_modules[row+r][col+c]=true;}else{_modules[row+r][col+c]=false;}}}}}};var setupTypeNumber=function(test){var bits=QRUtil.getBCHTypeNumber(_typeNumber);for(var i=0;i<18;i+=1){var mod=!test&&(bits>>i&1)==1;_modules[Math.floor(i/3)][i%3+_moduleCount-8-3]=mod;}for(var i=0;i<18;i+=1){var mod=!test&&(bits>>i&1)==1;_modules[i%3+_moduleCount-8-3][Math.floor(i/3)]=mod;}};var setupTypeInfo=function(test,maskPattern){var data=_errorCorrectionLevel<<3|maskPattern;var bits=QRUtil.getBCHTypeInfo(data);for(var i=0;i<15;i+=1){var mod=!test&&(bits>>i&1)==1;if(i<6){_modules[i][8]=mod;}else if(i<8){_modules[i+1][8]=mod;}else{_modules[_moduleCount-15+i][8]=mod;}}for(var i=0;i<15;i+=1){var mod=!test&&(bits>>i&1)==1;if(i<8){_modules[8][_moduleCount-i-1]=mod;}else if(i<9){_modules[8][15-i-1+1]=mod;}else{_modules[8][15-i-1]=mod;}}_modules[_moduleCount-8][8]=!test;};var mapData=function(data,maskPattern){var inc=-1;var row=_moduleCount-1;var bitIndex=7;var byteIndex=0;var maskFunc=QRUtil.getMaskFunction(maskPattern);for(var col=_moduleCount-1;col>0;col-=2){if(col==6)col-=1;while(true){for(var c=0;c<2;c+=1){if(_modules[row][col-c]==null){var dark=false;if(byteIndex<data.length){dark=(data[byteIndex]>>>bitIndex&1)==1;}var mask=maskFunc(row,col-c);if(mask){dark=!dark;}_modules[row][col-c]=dark;bitIndex-=1;if(bitIndex==-1){byteIndex+=1;bitIndex=7;}}}row+=inc;if(row<0||_moduleCount<=row){row-=inc;inc=-inc;break;}}}};var createBytes=function(buffer,rsBlocks){var offset=0;var maxDcCount=0;var maxEcCount=0;var dcdata=new Array(rsBlocks.length);var ecdata=new Array(rsBlocks.length);for(var r=0;r<rsBlocks.length;r+=1){var dcCount=rsBlocks[r].dataCount;var ecCount=rsBlocks[r].totalCount-dcCount;maxDcCount=Math.max(maxDcCount,dcCount);maxEcCount=Math.max(maxEcCount,ecCount);dcdata[r]=new Array(dcCount);for(var i=0;i<dcdata[r].length;i+=1){dcdata[r][i]=0xff&buffer.getBuffer()[i+offset];}offset+=dcCount;var rsPoly=QRUtil.getErrorCorrectPolynomial(ecCount);var rawPoly=qrPolynomial(dcdata[r],rsPoly.getLength()-1);var modPoly=rawPoly.mod(rsPoly);ecdata[r]=new Array(rsPoly.getLength()-1);for(var i=0;i<ecdata[r].length;i+=1){var modIndex=i+modPoly.getLength()-ecdata[r].length;ecdata[r][i]=modIndex>=0?modPoly.getAt(modIndex):0;}}var totalCodeCount=0;for(var i=0;i<rsBlocks.length;i+=1){totalCodeCount+=rsBlocks[i].totalCount;}var data=new Array(totalCodeCount);var index=0;for(var i=0;i<maxDcCount;i+=1){for(var r=0;r<rsBlocks.length;r+=1){if(i<dcdata[r].length){data[index]=dcdata[r][i];index+=1;}}}for(var i=0;i<maxEcCount;i+=1){for(var r=0;r<rsBlocks.length;r+=1){if(i<ecdata[r].length){data[index]=ecdata[r][i];index+=1;}}}return data;};var createData=function(typeNumber,errorCorrectionLevel,dataList){var rsBlocks=QRRSBlock.getRSBlocks(typeNumber,errorCorrectionLevel);var buffer=qrBitBuffer();for(var i=0;i<dataList.length;i+=1){var data=dataList[i];buffer.put(data.getMode(),4);buffer.put(data.getLength(),QRUtil.getLengthInBits(data.getMode(),typeNumber));data.write(buffer);}var totalDataCount=0;for(var i=0;i<rsBlocks.length;i+=1){totalDataCount+=rsBlocks[i].dataCount;}if(buffer.getLengthInBits()>totalDataCount*8){throw'code length overflow. ('+buffer.getLengthInBits()+'>'+totalDataCount*8+')';}if(buffer.getLengthInBits()+4<=totalDataCount*8){buffer.put(0,4);}while(buffer.getLengthInBits()%8!=0){buffer.putBit(false);}while(true){if(buffer.getLengthInBits()>=totalDataCount*8){break;}buffer.put(PAD0,8);if(buffer.getLengthInBits()>=totalDataCount*8){break;}buffer.put(PAD1,8);}return createBytes(buffer,rsBlocks);};_this.addData=function(data,mode){mode=mode||'Byte';var newData=null;switch(mode){case'Numeric':newData=qrNumber(data);break;case'Alphanumeric':newData=qrAlphaNum(data);break;case'Byte':newData=qr8BitByte(data);break;case'Kanji':newData=qrKanji(data);break;default:throw'mode:'+mode;}_dataList.push(newData);_dataCache=null;};_this.isDark=function(row,col){if(row<0||_moduleCount<=row||col<0||_moduleCount<=col){throw row+','+col;}return _modules[row][col];};_this.getModuleCount=function(){return _moduleCount;};_this.make=function(){if(_typeNumber<1){var typeNumber=1;for(;typeNumber<40;typeNumber++){var rsBlocks=QRRSBlock.getRSBlocks(typeNumber,_errorCorrectionLevel);var buffer=qrBitBuffer();for(var i=0;i<_dataList.length;i++){var data=_dataList[i];buffer.put(data.getMode(),4);buffer.put(data.getLength(),QRUtil.getLengthInBits(data.getMode(),typeNumber));data.write(buffer);}var totalDataCount=0;for(var i=0;i<rsBlocks.length;i++){totalDataCount+=rsBlocks[i].dataCount;}if(buffer.getLengthInBits()<=totalDataCount*8){break;}}_typeNumber=typeNumber;}makeImpl(false,getBestMaskPattern());};_this.createTableTag=function(cellSize,margin){cellSize=cellSize||2;margin=typeof margin=='undefined'?cellSize*4:margin;var qrHtml='';qrHtml+='<table style=\"';qrHtml+=' border-width: 0px; border-style: none;';qrHtml+=' border-collapse: collapse;';qrHtml+=' padding: 0px; margin: '+margin+'px;';qrHtml+='\">';qrHtml+='<tbody>';for(var r=0;r<_this.getModuleCount();r+=1){qrHtml+='<tr>';for(var c=0;c<_this.getModuleCount();c+=1){qrHtml+='<td style=\"';qrHtml+=' border-width: 0px; border-style: none;';qrHtml+=' border-collapse: collapse;';qrHtml+=' padding: 0px; margin: 0px;';qrHtml+=' width: '+cellSize+'px;';qrHtml+=' height: '+cellSize+'px;';qrHtml+=' background-color: ';qrHtml+=_this.isDark(r,c)?'#000000':'#ffffff';qrHtml+=';';qrHtml+='\"/>';}qrHtml+='</tr>';}qrHtml+='</tbody>';qrHtml+='</table>';return qrHtml;};_this.createSvgTag=function(cellSize,margin,alt,title){var opts={};if(typeof arguments[0]=='object'){opts=arguments[0];cellSize=opts.cellSize;margin=opts.margin;alt=opts.alt;title=opts.title;}cellSize=cellSize||2;margin=typeof margin=='undefined'?cellSize*4:margin;alt=typeof alt==='string'?{text:alt}:alt||{};alt.text=alt.text||null;alt.id=alt.text?alt.id||'qrcode-description':null;title=typeof title==='string'?{text:title}:title||{};title.text=title.text||null;title.id=title.text?title.id||'qrcode-title':null;var size=_this.getModuleCount()*cellSize+margin*2;var c,mc,r,mr,qrSvg='',rect;rect='l'+cellSize+',0 0,'+cellSize+' -'+cellSize+',0 0,-'+cellSize+'z ';qrSvg+='<svg version=\"1.1\" xmlns=\"http://www.w3.org/2000/svg\"';qrSvg+=!opts.scalable?' width=\"'+size+'px\" height=\"'+size+'px\"':'';qrSvg+=' viewBox=\"0 0 '+size+' '+size+'\" ';qrSvg+=' preserveAspectRatio=\"xMinYMin meet\"';qrSvg+=title.text||alt.text?' role=\"img\" aria-labelledby=\"'+escapeXml([title.id,alt.id].join(' ').trim())+'\"':'';qrSvg+='>';qrSvg+=title.text?'<title id=\"'+escapeXml(title.id)+'\">'+escapeXml(title.text)+'</title>':'';qrSvg+=alt.text?'<description id=\"'+escapeXml(alt.id)+'\">'+escapeXml(alt.text)+'</description>':'';qrSvg+='<rect width=\"100%\" height=\"100%\" fill=\"white\" cx=\"0\" cy=\"0\"/>';qrSvg+='<path d=\"';for(r=0;r<_this.getModuleCount();r+=1){mr=r*cellSize+margin;for(c=0;c<_this.getModuleCount();c+=1){if(_this.isDark(r,c)){mc=c*cellSize+margin;qrSvg+='M'+mc+','+mr+rect;}}}qrSvg+='\" stroke=\"transparent\" fill=\"black\"/>';qrSvg+='</svg>';return qrSvg;};_this.createDataURL=function(cellSize,margin){cellSize=cellSize||2;margin=typeof margin=='undefined'?cellSize*4:margin;var size=_this.getModuleCount()*cellSize+margin*2;var min=margin;var max=size-margin;return createDataURL(size,size,function(x,y){if(min<=x&&x<max&&min<=y&&y<max){var c=Math.floor((x-min)/cellSize);var r=Math.floor((y-min)/cellSize);return _this.isDark(r,c)?0:1;}else{return 1;}});};_this.createImgTag=function(cellSize,margin,alt){cellSize=cellSize||2;margin=typeof margin=='undefined'?cellSize*4:margin;var size=_this.getModuleCount()*cellSize+margin*2;var img='';img+='<img';img+='\\\\u0020src=\"';img+=_this.createDataURL(cellSize,margin);img+='\"';img+='\\\\u0020width=\"';img+=size;img+='\"';img+='\\\\u0020height=\"';img+=size;img+='\"';if(alt){img+='\\\\u0020alt=\"';img+=escapeXml(alt);img+='\"';}img+='/>';return img;};var escapeXml=function(s){var escaped='';for(var i=0;i<s.length;i+=1){var c=s.charAt(i);switch(c){case'<':escaped+='&lt;';break;case'>':escaped+='&gt;';break;case'&':escaped+='&amp;';break;case'\"':escaped+='&quot;';break;default:escaped+=c;break;}}return escaped;};var _createHalfASCII=function(margin){var cellSize=1;margin=typeof margin=='undefined'?cellSize*2:margin;var size=_this.getModuleCount()*cellSize+margin*2;var min=margin;var max=size-margin;var y,x,r1,r2,p;var blocks={'██':'█','█ ':'▀',' █':'▄','  ':' '};var blocksLastLineNoMargin={'██':'▀','█ ':'▀',' █':' ','  ':' '};var ascii='';for(y=0;y<size;y+=2){r1=Math.floor((y-min)/cellSize);r2=Math.floor((y+1-min)/cellSize);for(x=0;x<size;x+=1){p='█';if(min<=x&&x<max&&min<=y&&y<max&&_this.isDark(r1,Math.floor((x-min)/cellSize))){p=' ';}if(min<=x&&x<max&&min<=y+1&&y+1<max&&_this.isDark(r2,Math.floor((x-min)/cellSize))){p+=' ';}else{p+='█';}ascii+=margin<1&&y+1>=max?blocksLastLineNoMargin[p]:blocks[p];}ascii+='\\\\n';}if(size%2&&margin>0){return ascii.substring(0,ascii.length-size-1)+Array(size+1).join('▀');}return ascii.substring(0,ascii.length-1);};_this.createASCII=function(cellSize,margin){cellSize=cellSize||1;if(cellSize<2){return _createHalfASCII(margin);}cellSize-=1;margin=typeof margin=='undefined'?cellSize*2:margin;var size=_this.getModuleCount()*cellSize+margin*2;var min=margin;var max=size-margin;var y,x,r,p;var white=Array(cellSize+1).join('██');var black=Array(cellSize+1).join('  ');var ascii='';var line='';for(y=0;y<size;y+=1){r=Math.floor((y-min)/cellSize);line='';for(x=0;x<size;x+=1){p=1;if(min<=x&&x<max&&min<=y&&y<max&&_this.isDark(r,Math.floor((x-min)/cellSize))){p=0;}line+=p?white:black;}for(r=0;r<cellSize;r+=1){ascii+=line+'\\\\n';}}return ascii.substring(0,ascii.length-1);};_this.renderTo2dContext=function(context,cellSize){cellSize=cellSize||2;var length=_this.getModuleCount();for(var row=0;row<length;row++){for(var col=0;col<length;col++){context.fillStyle=_this.isDark(row,col)?'black':'white';context.fillRect(row*cellSize,col*cellSize,cellSize,cellSize);}}};return _this;};qrcode.stringToBytesFuncs={'default':function(s){var bytes=[];for(var i=0;i<s.length;i+=1){var c=s.charCodeAt(i);bytes.push(c&0xff);}return bytes;}};qrcode.stringToBytes=qrcode.stringToBytesFuncs['default'];qrcode.createStringToBytes=function(unicodeData,numChars){var unicodeMap=function(){var bin=base64DecodeInputStream(unicodeData);var read=function(){var b=bin.read();if(b==-1)throw'eof';return b;};var count=0;var unicodeMap={};while(true){var b0=bin.read();if(b0==-1)break;var b1=read();var b2=read();var b3=read();var k=String.fromCharCode(b0<<8|b1);var v=b2<<8|b3;unicodeMap[k]=v;count+=1;}if(count!=numChars){throw count+' != '+numChars;}return unicodeMap;}();var unknownChar='?'.charCodeAt(0);return function(s){var bytes=[];for(var i=0;i<s.length;i+=1){var c=s.charCodeAt(i);if(c<128){bytes.push(c);}else{var b=unicodeMap[s.charAt(i)];if(typeof b=='number'){if((b&0xff)==b){bytes.push(b);}else{bytes.push(b>>>8);bytes.push(b&0xff);}}else{bytes.push(unknownChar);}}}return bytes;};};var QRMode={MODE_NUMBER:1<<0,MODE_ALPHA_NUM:1<<1,MODE_8BIT_BYTE:1<<2,MODE_KANJI:1<<3};var QRErrorCorrectionLevel={L:1,M:0,Q:3,H:2};var QRMaskPattern={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};var QRUtil=function(){var PATTERN_POSITION_TABLE=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]];var G15=1<<10|1<<8|1<<5|1<<4|1<<2|1<<1|1<<0;var G18=1<<12|1<<11|1<<10|1<<9|1<<8|1<<5|1<<2|1<<0;var G15_MASK=1<<14|1<<12|1<<10|1<<4|1<<1;var _this={};var getBCHDigit=function(data){var digit=0;while(data!=0){digit+=1;data>>>=1;}return digit;};_this.getBCHTypeInfo=function(data){var d=data<<10;while(getBCHDigit(d)-getBCHDigit(G15)>=0){d^=G15<<getBCHDigit(d)-getBCHDigit(G15);}return(data<<10|d)^G15_MASK;};_this.getBCHTypeNumber=function(data){var d=data<<12;while(getBCHDigit(d)-getBCHDigit(G18)>=0){d^=G18<<getBCHDigit(d)-getBCHDigit(G18);}return data<<12|d;};_this.getPatternPosition=function(typeNumber){return PATTERN_POSITION_TABLE[typeNumber-1];};_this.getMaskFunction=function(maskPattern){switch(maskPattern){case QRMaskPattern.PATTERN000:return function(i,j){return(i+j)%2==0;};case QRMaskPattern.PATTERN001:return function(i,j){return i%2==0;};case QRMaskPattern.PATTERN010:return function(i,j){return j%3==0;};case QRMaskPattern.PATTERN011:return function(i,j){return(i+j)%3==0;};case QRMaskPattern.PATTERN100:return function(i,j){return(Math.floor(i/2)+Math.floor(j/3))%2==0;};case QRMaskPattern.PATTERN101:return function(i,j){return i*j%2+i*j%3==0;};case QRMaskPattern.PATTERN110:return function(i,j){return(i*j%2+i*j%3)%2==0;};case QRMaskPattern.PATTERN111:return function(i,j){return(i*j%3+(i+j)%2)%2==0;};default:throw'bad maskPattern:'+maskPattern;}};_this.getErrorCorrectPolynomial=function(errorCorrectLength){var a=qrPolynomial([1],0);for(var i=0;i<errorCorrectLength;i+=1){a=a.multiply(qrPolynomial([1,QRMath.gexp(i)],0));}return a;};_this.getLengthInBits=function(mode,type){if(1<=type&&type<10){switch(mode){case QRMode.MODE_NUMBER:return 10;case QRMode.MODE_ALPHA_NUM:return 9;case QRMode.MODE_8BIT_BYTE:return 8;case QRMode.MODE_KANJI:return 8;default:throw'mode:'+mode;}}else if(type<27){switch(mode){case QRMode.MODE_NUMBER:return 12;case QRMode.MODE_ALPHA_NUM:return 11;case QRMode.MODE_8BIT_BYTE:return 16;case QRMode.MODE_KANJI:return 10;default:throw'mode:'+mode;}}else if(type<41){switch(mode){case QRMode.MODE_NUMBER:return 14;case QRMode.MODE_ALPHA_NUM:return 13;case QRMode.MODE_8BIT_BYTE:return 16;case QRMode.MODE_KANJI:return 12;default:throw'mode:'+mode;}}else{throw'type:'+type;}};_this.getLostPoint=function(qrcode){var moduleCount=qrcode.getModuleCount();var lostPoint=0;for(var row=0;row<moduleCount;row+=1){for(var col=0;col<moduleCount;col+=1){var sameCount=0;var dark=qrcode.isDark(row,col);for(var r=-1;r<=1;r+=1){if(row+r<0||moduleCount<=row+r){continue;}for(var c=-1;c<=1;c+=1){if(col+c<0||moduleCount<=col+c){continue;}if(r==0&&c==0){continue;}if(dark==qrcode.isDark(row+r,col+c)){sameCount+=1;}}}if(sameCount>5){lostPoint+=3+sameCount-5;}}};for(var row=0;row<moduleCount-1;row+=1){for(var col=0;col<moduleCount-1;col+=1){var count=0;if(qrcode.isDark(row,col))count+=1;if(qrcode.isDark(row+1,col))count+=1;if(qrcode.isDark(row,col+1))count+=1;if(qrcode.isDark(row+1,col+1))count+=1;if(count==0||count==4){lostPoint+=3;}}}for(var row=0;row<moduleCount;row+=1){for(var col=0;col<moduleCount-6;col+=1){if(qrcode.isDark(row,col)&&!qrcode.isDark(row,col+1)&&qrcode.isDark(row,col+2)&&qrcode.isDark(row,col+3)&&qrcode.isDark(row,col+4)&&!qrcode.isDark(row,col+5)&&qrcode.isDark(row,col+6)){lostPoint+=40;}}}for(var col=0;col<moduleCount;col+=1){for(var row=0;row<moduleCount-6;row+=1){if(qrcode.isDark(row,col)&&!qrcode.isDark(row+1,col)&&qrcode.isDark(row+2,col)&&qrcode.isDark(row+3,col)&&qrcode.isDark(row+4,col)&&!qrcode.isDark(row+5,col)&&qrcode.isDark(row+6,col)){lostPoint+=40;}}}var darkCount=0;for(var col=0;col<moduleCount;col+=1){for(var row=0;row<moduleCount;row+=1){if(qrcode.isDark(row,col)){darkCount+=1;}}}var ratio=Math.abs(100*darkCount/moduleCount/moduleCount-50)/5;lostPoint+=ratio*10;return lostPoint;};return _this;}();var QRMath=function(){var EXP_TABLE=new Array(256);var LOG_TABLE=new Array(256);for(var i=0;i<8;i+=1){EXP_TABLE[i]=1<<i;}for(var i=8;i<256;i+=1){EXP_TABLE[i]=EXP_TABLE[i-4]^EXP_TABLE[i-5]^EXP_TABLE[i-6]^EXP_TABLE[i-8];}for(var i=0;i<255;i+=1){LOG_TABLE[EXP_TABLE[i]]=i;}var _this={};_this.glog=function(n){if(n<1){throw'glog('+n+')';}return LOG_TABLE[n];};_this.gexp=function(n){while(n<0){n+=255;}while(n>=256){n-=255;}return EXP_TABLE[n];};return _this;}();function qrPolynomial(num,shift){if(typeof num.length=='undefined'){throw num.length+'/'+shift;}var _num=function(){var offset=0;while(offset<num.length&&num[offset]==0){offset+=1;}var _num=new Array(num.length-offset+shift);for(var i=0;i<num.length-offset;i+=1){_num[i]=num[i+offset];}return _num;}();var _this={};_this.getAt=function(index){return _num[index];};_this.getLength=function(){return _num.length;};_this.multiply=function(e){var num=new Array(_this.getLength()+e.getLength()-1);for(var i=0;i<_this.getLength();i+=1){for(var j=0;j<e.getLength();j+=1){num[i+j]^=QRMath.gexp(QRMath.glog(_this.getAt(i))+QRMath.glog(e.getAt(j)));}}return qrPolynomial(num,0);};_this.mod=function(e){if(_this.getLength()-e.getLength()<0){return _this;}var ratio=QRMath.glog(_this.getAt(0))-QRMath.glog(e.getAt(0));var num=new Array(_this.getLength());for(var i=0;i<_this.getLength();i+=1){num[i]=_this.getAt(i);}for(var i=0;i<e.getLength();i+=1){num[i]^=QRMath.gexp(QRMath.glog(e.getAt(i))+ratio);}return qrPolynomial(num,0).mod(e);};return _this;};var QRRSBlock=function(){var RS_BLOCK_TABLE=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]];var qrRSBlock=function(totalCount,dataCount){var _this={};_this.totalCount=totalCount;_this.dataCount=dataCount;return _this;};var _this={};var getRsBlockTable=function(typeNumber,errorCorrectionLevel){switch(errorCorrectionLevel){case QRErrorCorrectionLevel.L:return RS_BLOCK_TABLE[(typeNumber-1)*4+0];case QRErrorCorrectionLevel.M:return RS_BLOCK_TABLE[(typeNumber-1)*4+1];case QRErrorCorrectionLevel.Q:return RS_BLOCK_TABLE[(typeNumber-1)*4+2];case QRErrorCorrectionLevel.H:return RS_BLOCK_TABLE[(typeNumber-1)*4+3];default:return undefined;}};_this.getRSBlocks=function(typeNumber,errorCorrectionLevel){var rsBlock=getRsBlockTable(typeNumber,errorCorrectionLevel);if(typeof rsBlock=='undefined'){throw'bad rs block @ typeNumber:'+typeNumber+'/errorCorrectionLevel:'+errorCorrectionLevel;}var length=rsBlock.length/3;var list=[];for(var i=0;i<length;i+=1){var count=rsBlock[i*3+0];var totalCount=rsBlock[i*3+1];var dataCount=rsBlock[i*3+2];for(var j=0;j<count;j+=1){list.push(qrRSBlock(totalCount,dataCount));}}return list;};return _this;}();var qrBitBuffer=function(){var _buffer=[];var _length=0;var _this={};_this.getBuffer=function(){return _buffer;};_this.getAt=function(index){var bufIndex=Math.floor(index/8);return(_buffer[bufIndex]>>>7-index%8&1)==1;};_this.put=function(num,length){for(var i=0;i<length;i+=1){_this.putBit((num>>>length-i-1&1)==1);}};_this.getLengthInBits=function(){return _length;};_this.putBit=function(bit){var bufIndex=Math.floor(_length/8);if(_buffer.length<=bufIndex){_buffer.push(0);}if(bit){_buffer[bufIndex]|=0x80>>>_length%8;}_length+=1;};return _this;};var qrNumber=function(data){var _mode=QRMode.MODE_NUMBER;var _data=data;var _this={};_this.getMode=function(){return _mode;};_this.getLength=function(buffer){return _data.length;};_this.write=function(buffer){var data=_data;var i=0;while(i+2<data.length){buffer.put(strToNum(data.substring(i,i+3)),10);i+=3;}if(i<data.length){if(data.length-i==1){buffer.put(strToNum(data.substring(i,i+1)),4);}else if(data.length-i==2){buffer.put(strToNum(data.substring(i,i+2)),7);}}};var strToNum=function(s){var num=0;for(var i=0;i<s.length;i+=1){num=num*10+chatToNum(s.charAt(i));}return num;};var chatToNum=function(c){if('0'<=c&&c<='9'){return c.charCodeAt(0)-'0'.charCodeAt(0);}throw'illegal char :'+c;};return _this;};var qrAlphaNum=function(data){var _mode=QRMode.MODE_ALPHA_NUM;var _data=data;var _this={};_this.getMode=function(){return _mode;};_this.getLength=function(buffer){return _data.length;};_this.write=function(buffer){var s=_data;var i=0;while(i+1<s.length){buffer.put(getCode(s.charAt(i))*45+getCode(s.charAt(i+1)),11);i+=2;}if(i<s.length){buffer.put(getCode(s.charAt(i)),6);}};var getCode=function(c){if('0'<=c&&c<='9'){return c.charCodeAt(0)-'0'.charCodeAt(0);}else if('A'<=c&&c<='Z'){return c.charCodeAt(0)-'A'.charCodeAt(0)+10;}else{switch(c){case' ':return 36;case'$':return 37;case'%':return 38;case'*':return 39;case'+':return 40;case'-':return 41;case'.':return 42;case'/':return 43;case':':return 44;default:throw'illegal char :'+c;}}};return _this;};var qr8BitByte=function(data){var _mode=QRMode.MODE_8BIT_BYTE;var _data=data;var _bytes=qrcode.stringToBytes(data);var _this={};_this.getMode=function(){return _mode;};_this.getLength=function(buffer){return _bytes.length;};_this.write=function(buffer){for(var i=0;i<_bytes.length;i+=1){buffer.put(_bytes[i],8);}};return _this;};var qrKanji=function(data){var _mode=QRMode.MODE_KANJI;var _data=data;var stringToBytes=qrcode.stringToBytesFuncs['SJIS'];if(!stringToBytes){throw'sjis not supported.';}!function(c,code){var test=stringToBytes(c);if(test.length!=2||(test[0]<<8|test[1])!=code){throw'sjis not supported.';}}('\\\\u53cb',0x9746);var _bytes=stringToBytes(data);var _this={};_this.getMode=function(){return _mode;};_this.getLength=function(buffer){return~~(_bytes.length/2);};_this.write=function(buffer){var data=_bytes;var i=0;while(i+1<data.length){var c=(0xff&data[i])<<8|0xff&data[i+1];if(0x8140<=c&&c<=0x9FFC){c-=0x8140;}else if(0xE040<=c&&c<=0xEBBF){c-=0xC140;}else{throw'illegal char at '+(i+1)+'/'+c;}c=(c>>>8&0xff)*0xC0+(c&0xff);buffer.put(c,13);i+=2;}if(i<data.length){throw'illegal char at '+(i+1);}};return _this;};var byteArrayOutputStream=function(){var _bytes=[];var _this={};_this.writeByte=function(b){_bytes.push(b&0xff);};_this.writeShort=function(i){_this.writeByte(i);_this.writeByte(i>>>8);};_this.writeBytes=function(b,off,len){off=off||0;len=len||b.length;for(var i=0;i<len;i+=1){_this.writeByte(b[i+off]);}};_this.writeString=function(s){for(var i=0;i<s.length;i+=1){_this.writeByte(s.charCodeAt(i));}};_this.toByteArray=function(){return _bytes;};_this.toString=function(){var s='';s+='[';for(var i=0;i<_bytes.length;i+=1){if(i>0){s+=',';}s+=_bytes[i];}s+=']';return s;};return _this;};var base64EncodeOutputStream=function(){var _buffer=0;var _buflen=0;var _length=0;var _base64='';var _this={};var writeEncoded=function(b){_base64+=String.fromCharCode(encode(b&0x3f));};var encode=function(n){if(n<0){}else if(n<26){return 0x41+n;}else if(n<52){return 0x61+(n-26);}else if(n<62){return 0x30+(n-52);}else if(n==62){return 0x2b;}else if(n==63){return 0x2f;}throw'n:'+n;};_this.writeByte=function(n){_buffer=_buffer<<8|n&0xff;_buflen+=8;_length+=1;while(_buflen>=6){writeEncoded(_buffer>>>_buflen-6);_buflen-=6;}};_this.flush=function(){if(_buflen>0){writeEncoded(_buffer<<6-_buflen);_buffer=0;_buflen=0;}if(_length%3!=0){var padlen=3-_length%3;for(var i=0;i<padlen;i+=1){_base64+='=';}}};_this.toString=function(){return _base64;};return _this;};var base64DecodeInputStream=function(str){var _str=str;var _pos=0;var _buffer=0;var _buflen=0;var _this={};_this.read=function(){while(_buflen<8){if(_pos>=_str.length){if(_buflen==0){return-1;}throw'unexpected end of file./'+_buflen;}var c=_str.charAt(_pos);_pos+=1;if(c=='='){_buflen=0;return-1;}else if(c.match(/^\\\\s$/)){continue;}_buffer=_buffer<<6|decode(c.charCodeAt(0));_buflen+=6;}var n=_buffer>>>_buflen-8&0xff;_buflen-=8;return n;};var decode=function(c){if(0x41<=c&&c<=0x5a){return c-0x41;}else if(0x61<=c&&c<=0x7a){return c-0x61+26;}else if(0x30<=c&&c<=0x39){return c-0x30+52;}else if(c==0x2b){return 62;}else if(c==0x2f){return 63;}else{throw'c:'+c;}};return _this;};var gifImage=function(width,height){var _width=width;var _height=height;var _data=new Array(width*height);var _this={};_this.setPixel=function(x,y,pixel){_data[y*_width+x]=pixel;};_this.write=function(out){out.writeString('GIF87a');out.writeShort(_width);out.writeShort(_height);out.writeByte(0x80);out.writeByte(0);out.writeByte(0);out.writeByte(0x00);out.writeByte(0x00);out.writeByte(0x00);out.writeByte(0xff);out.writeByte(0xff);out.writeByte(0xff);out.writeString(',');out.writeShort(0);out.writeShort(0);out.writeShort(_width);out.writeShort(_height);out.writeByte(0);var lzwMinCodeSize=2;var raster=getLZWRaster(lzwMinCodeSize);out.writeByte(lzwMinCodeSize);var offset=0;while(raster.length-offset>255){out.writeByte(255);out.writeBytes(raster,offset,255);offset+=255;}out.writeByte(raster.length-offset);out.writeBytes(raster,offset,raster.length-offset);out.writeByte(0x00);out.writeString(';');};var bitOutputStream=function(out){var _out=out;var _bitLength=0;var _bitBuffer=0;var _this={};_this.write=function(data,length){if(data>>>length!=0){throw'length over';}while(_bitLength+length>=8){_out.writeByte(0xff&(data<<_bitLength|_bitBuffer));length-=8-_bitLength;data>>>=8-_bitLength;_bitBuffer=0;_bitLength=0;}_bitBuffer=data<<_bitLength|_bitBuffer;_bitLength=_bitLength+length;};_this.flush=function(){if(_bitLength>0){_out.writeByte(_bitBuffer);}};return _this;};var getLZWRaster=function(lzwMinCodeSize){var clearCode=1<<lzwMinCodeSize;var endCode=(1<<lzwMinCodeSize)+1;var bitLength=lzwMinCodeSize+1;var table=lzwTable();for(var i=0;i<clearCode;i+=1){table.add(String.fromCharCode(i));}table.add(String.fromCharCode(clearCode));table.add(String.fromCharCode(endCode));var byteOut=byteArrayOutputStream();var bitOut=bitOutputStream(byteOut);bitOut.write(clearCode,bitLength);var dataIndex=0;var s=String.fromCharCode(_data[dataIndex]);dataIndex+=1;while(dataIndex<_data.length){var c=String.fromCharCode(_data[dataIndex]);dataIndex+=1;if(table.contains(s+c)){s=s+c;}else{bitOut.write(table.indexOf(s),bitLength);if(table.size()<0xfff){if(table.size()==1<<bitLength){bitLength+=1;}table.add(s+c);}s=c;}}bitOut.write(table.indexOf(s),bitLength);bitOut.write(endCode,bitLength);bitOut.flush();return byteOut.toByteArray();};var lzwTable=function(){var _map={};var _size=0;var _this={};_this.add=function(key){if(_this.contains(key)){throw'dup key:'+key;}_map[key]=_size;_size+=1;};_this.size=function(){return _size;};_this.indexOf=function(key){return _map[key];};_this.contains=function(key){return typeof _map[key]!='undefined';};return _this;};return _this;};var createDataURL=function(width,height,getPixel){var gif=gifImage(width,height);for(var y=0;y<height;y+=1){for(var x=0;x<width;x+=1){gif.setPixel(x,y,getPixel(x,y));}}var b=byteArrayOutputStream();gif.write(b);var base64=base64EncodeOutputStream();var bytes=b.toByteArray();for(var i=0;i<bytes.length;i+=1){base64.writeByte(bytes[i]);}base64.flush();return'data:image/gif;base64,'+base64;};return qrcode;}();";
/* پوسته اختصاصی GOD — یک‌بار تعریف، مشترک بین پنل و صفحه اشتراک */
const GOD_CSS_CORE = "\n/* ---------- پوسته اختصاصی GOD (مشترک بین پنل و صفحه اشتراک) ---------- */\nbody{background:radial-gradient(900px 520px at 88% -8%,rgba(var(--p),.30),transparent 62%),radial-gradient(760px 480px at -5% 108%,rgba(var(--g),.13),transparent 62%),var(--bg0)!important;background-attachment:fixed!important}\n.t3d,.card3d,.hero3d,.card3d .halo{transform:none!important;animation:none!important}\n.card,.panel-card,.stat,.tgcard{border-radius:18px;border:1px solid var(--line);\n  -webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);\n  box-shadow:0 12px 34px rgba(8,3,24,.55),inset 0 1px 0 rgba(255,255,255,.05);transition:border-color .2s,box-shadow .2s}\n.panel-card:hover,.stat:hover{border-color:var(--line2);box-shadow:0 14px 38px rgba(8,3,24,.6),0 0 0 1px rgba(var(--g),.10),inset 0 1px 0 rgba(255,255,255,.06)}\n.btn:not(.ghost){background:var(--accGrad)!important;color:#1b1303!important;font-weight:800;border:0!important;\n  box-shadow:0 8px 20px rgba(var(--g),.22),inset 0 1px 0 rgba(255,255,255,.35);transition:transform .15s,filter .15s}\n.btn:not(.ghost):hover{filter:brightness(1.08);transform:translateY(-1px)}\n.btn.ghost{color:var(--txt);background:rgba(var(--p),.10)!important;border:1px solid var(--line2)!important}\n.btn.ghost:hover{background:rgba(var(--p),.20)!important}\ninput:not([type=checkbox]):not([type=radio]),select,textarea{border-color:var(--line)!important}\ninput:focus,select:focus,textarea:focus{border-color:rgba(var(--g),.65)!important;box-shadow:0 0 0 3px rgba(var(--p),.22)!important;outline:none}\n.nav button{position:relative;border-radius:12px;transition:background .18s,color .18s}\n.nav button:hover{background:rgba(var(--p),.12)}\n.nav button.act{background:linear-gradient(90deg,rgba(var(--p),.26),rgba(var(--g),.10));color:var(--accHi);box-shadow:inset -3px 0 0 var(--blue)}\n.panel-card h2 .ln{background:linear-gradient(90deg,rgba(var(--g),.55),rgba(var(--p),.0))!important}\n.stat .sic,.panel-card h2 .hic,.sic,.hic{background:rgba(var(--p),.18)!important;color:var(--accHi)!important;border:1px solid var(--line2)!important;box-shadow:none!important}\n.stat .sic svg,.panel-card h2 .hic svg{color:var(--accHi)!important}\n::-webkit-scrollbar{width:9px;height:9px}::-webkit-scrollbar-thumb{background:rgba(var(--p),.45);border-radius:9px}::-webkit-scrollbar-track{background:transparent}\n::selection{background:rgba(var(--g),.35)}\n@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n\n/* نوار اعلان سراسری و حالت تعمیر */\n#god-banner-bar{position:sticky;top:0;z-index:70;padding:9px 14px;text-align:center;font-weight:700;font-size:13px;line-height:1.7;\n  background:linear-gradient(90deg,rgba(var(--p),.30),rgba(var(--g),.18));border-bottom:1px solid var(--line2);color:var(--accHi);\n  -webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}\n#god-banner-bar.maint{background:rgba(255,176,32,.16);color:#ffd27a;border-bottom-color:rgba(255,176,32,.45)}\n";
const GOD_CSS_PANEL = GOD_CSS_CORE + "\n/* هدر فشرده داشبورد */\n#sec-dash .hero-chips .chip:not(.on):not(#hero-users):not(#hero-req){display:none}\n#sec-dash .hero-in{padding:14px 16px;gap:14px}\n#sec-dash .hero-logo{width:54px;height:54px}\n\n/* شبکه کارت‌های آمار */\n#sec-dash .g-stats{grid-template-columns:repeat(auto-fit,minmax(150px,1fr))!important}\n\n/* دسترسی سریع داشبورد */\n.god-quick{margin-top:14px;display:grid;gap:14px;grid-template-columns:1fr}\n.gq-actions{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}\n.gq-tile{display:flex;flex-direction:column;align-items:center;gap:8px;padding:14px 8px;border-radius:14px;cursor:pointer;\n  background:var(--card);border:1px solid var(--line);color:var(--txt);font:700 12.5px/1.3 inherit;transition:border-color .15s,background .15s}\n.gq-tile:hover{border-color:var(--line2);background:rgba(var(--p),.16)}\n.gq-tile svg{width:24px;height:24px;color:var(--accHi)}\n#gq-msg{font-size:12px;color:var(--mut);min-height:16px;text-align:center}\n.gq-row{display:grid;grid-template-columns:1fr auto;gap:6px 10px;align-items:center;padding:10px 0;border-bottom:1px dashed var(--line)}\n.gq-row:last-child{border-bottom:0}\n.gq-name{font-weight:700;direction:ltr;text-align:right}\n.gq-chip{font-size:11.5px;padding:3px 10px;border-radius:99px;border:1px solid var(--line2);color:var(--accHi)}\n.gq-chip.bad{color:#ff8a9b;border-color:rgba(255,84,112,.5);background:rgba(255,84,112,.08)}\n.gq-chip.warn{color:#ffd27a;border-color:rgba(255,176,32,.5);background:rgba(255,176,32,.08)}\n.gq-chip.off{color:var(--mut);border-color:var(--line)}\n\n.gq-empty{padding:16px 0;text-align:center;color:var(--mut)}\n\n\n/* ناوبری پایین صفحه در موبایل */\n@media (max-width:900px){\n  aside{position:fixed!important;top:auto!important;bottom:0;left:0;right:0;width:100%!important;height:auto!important;\n    flex-direction:row!important;justify-content:space-around;align-items:stretch!important;gap:0!important;\n    padding:6px 4px calc(6px + env(safe-area-inset-bottom))!important;z-index:60;overflow:visible!important;\n    border-left:0!important;border-top:1px solid var(--line2);background:rgba(9,5,18,.93)!important;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}\n  .side-brand,.side-foot{display:none!important}\n  .nav{flex:1;flex-direction:row!important;justify-content:space-around;gap:0!important}\n  .nav button{flex:1;min-width:0;flex-direction:column!important;gap:3px!important;padding:6px 2px!important;border-radius:12px;box-shadow:none!important}\n  .nav button.act{box-shadow:inset 0 -3px 0 var(--blue)!important;border-radius:12px 12px 4px 4px}\n  .nav button svg{width:21px;height:21px}\n  .nav button span.txt{display:block!important;font-size:10px!important;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n  .nav .cnt{top:1px!important;left:50%!important;margin:0 0 0 8px!important}\n  main{padding:14px 13px 100px!important}\n  .gq-actions{grid-template-columns:repeat(2,1fr)}\n}\n@media (min-width:901px){.god-quick{grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);align-items:start}.gq-actions{grid-template-columns:repeat(2,1fr)}}\n\n/* بخش ابزارها */\n#sec-tools textarea,#sec-tools input[type=text]{width:100%;background:var(--card2);border:1px solid var(--line);border-radius:12px;color:var(--txt);padding:11px 13px;font:inherit;outline:none}\n#sec-tools textarea:focus,#sec-tools input[type=text]:focus{border-color:var(--line2)}\n#sec-tools .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}\n#sec-tools .note{margin-bottom:10px}\n.tl-out{margin-top:10px;font-size:12.5px;color:var(--mut);white-space:pre-wrap;word-break:break-word}\n.tl-link{direction:ltr;text-align:left;font-size:12.5px;word-break:break-all;color:var(--accHi)}\n.btn.danger{background:linear-gradient(135deg,#b91c1c,#ef4444)!important;color:#fff!important}\n.tk{border:1px solid var(--line);border-radius:12px;padding:12px;margin-top:10px}\n.tk-h{display:flex;justify-content:space-between;gap:8px;font-weight:700;flex-wrap:wrap}\n.tk-m{margin-top:8px;font-size:12.5px;color:var(--mut);white-space:pre-wrap;word-break:break-word}\n.tk-r{margin-top:8px}\n\n/* کارت‌های جمع‌شونده (آکاردئونی) */\n.panel-card.acc>h2{cursor:pointer;user-select:none;margin-bottom:0}\n.panel-card.acc>h2::after{content:'';flex:none;width:8px;height:8px;margin-inline-start:8px;margin-top:-3px;border:solid var(--accHi);border-width:0 2px 2px 0;transform:rotate(45deg);transition:transform .2s,margin .2s}\n.panel-card.acc.open>h2::after{transform:rotate(-135deg);margin-top:4px}\n.panel-card.acc>.acc-body{display:none;margin-top:14px}\n.panel-card.acc.open>.acc-body{display:block;animation:accIn .2s ease}\n@keyframes accIn{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}\n\n#sec-tools .btn.ghost.on{border-color:var(--blue)!important;color:var(--accHi);box-shadow:0 0 0 2px rgba(var(--g),.25)}\n\n";
const GOD_CSS_SUB = GOD_CSS_CORE;
// جدول رشته‌های رمزنگاری‌شده بخش‌های حساس هسته

const GOD_AVATAR = "UklGRri+AABXRUJQVlA4IKy+AACQJAKdASoAAgACPkkgjUSioiGlKVbrQKAJCU3LyfY2rNjffOEdflpeXsH/B84vjXtu9y/cv8x+wfzHfy++TsXzEukv01+avzP/3X7S+6b9Qf/P/R/v/9Av61fsz/tPbR/df3mfuv6j/3I/bz3sv+j+3vu2/zfqE/2D/nf//sM/3S/+nuMftV/8PaP/9X7wf+D5TP7j/0f3X/+Xvbf///r+4B/+fav/gH/w9QDru/Sf57/rvyx89/yD6t/Lf37/Of8f/Ce7Nn/9c/z/Mr+X/hz9v/ef3p9s/+1/mfJf85/jv+p/oPYF/IP5//nP75+4P+Q/ez6evwf+z4Qu8/8L/w+oX7o/Zv9v/i/3d/x3qSf7npX9sf+77gP9Q/uv/V/w372fIH/I8Kf8f/0f3K+AH+p/4r/sf6f8yPpe/tv/P/o/9P+4vtr/S/9F/5/9F/s/kH/mX9i/4v+C/0P/1/03///9P3r//X3KfuT/+vda/Y3/9NNLdnRRAhVIo3uBakG2fBqHmGKfJLO75hf/UfaRY0gNupTbjKlNLZCPpA/sGDJhA5xY3TrCtlb5aXXE8Onef5dKeD1g9YR1AfzkAT6XFMzHL/YBX1eVX/UP5sdoUcQUQnCXKhDtNT59HKTcTvvbr1LjtetLkhW+RRtePToacoCLOQ2s09EcPjSCvpzOKB97ZfMkWFJdDJ5G7nygZRGUHg0k+NXVgTLjF1P+6OsjS7sPL88ul4j//pQQfe67//VUn/7JGdoGoWmZW+xQnxtSF17kvhMCgx24zmOkg+a51J3ELcZGBBbLMidD4kz/h2vFD0CsQfzkWKp1QcEehwCBLMe1hKotmABKjJSAy+XAfcWPRMHD9e3EnHv5ErlHWOEhodm/8Dk9ZwA3K1GigIZGrAmrGrDeEFtv6UcoFYkgJsQRGTdbBV89a6B834S1n7yRuM7yBbGK6Z8vRXfj+iWxlKjPyK4fQ6PpSv5N47hi/bxvemXlX/LJ8rE5VmPjw7Nkvic6GcxUI0lxfXyStgsJtV55zg2xlgfcMCRnL6TijAHP2pig+BWx7RsHpEq8p2nMqElPdwi01JCjGWLJN6gHchsSkMc94Le6WQZV5YHJYb8oN7jQfMoKRhW4oR/RRjzedlouQPTqJ16clkcYufT97J9W05NSPhxZiB5zRuBCunW91kRQqZVCqpyuPebMT13hVVmSO3kXfukQgrtAQ7wRBs04tSzs/tJPVw/jY9cefG8v7Mlz45w4B5vu72KqN/C3/SI3zWb10in1nkIkoNMKYJ4XifKaACgFRl1BxjIxC3G2+yhKRElJj+WwpXz7r3+RKyIvpHYjyesOWLNGEA0C0afIuCWSpPsPoYt9jX1L/JP7xim/tYyS812RYEawBFpCCwPwEvvP3UkdR84oxNdPhJIl0w5KLK45SrUDGe+MS5xxJKn4KX5Q2BZGzPR4SZdax/auQl3ANuvdKG7LIingGirJ88J0aupz7PslRn4rhx8FcW7eO8EMmHeaiING3ADdT02USjEXHksx42UvQt9LcmHlWe1dWchzB7fs0uSnSq64R9VHy7mw2vOtnqkc+CtkS5V1B1sVdlqYlL89F3vMNP/pL7tIinCj12Xe2SE39QqhUMYnhhZFH6gNbjgcXIlBHI9ytPdY1AupsJMj/gjk5TihyfP8yXByaaUNYaS5N+Vf9E22V5NvY2RofTzsUs+4wnkLxJiK5zUEdwq/rGv/Z68iIkXAAetUs1TgSxMgi2ehnwRJaN6JtG2zt3UsI9MGYIHHvR3/mzAcFhSEZ8vb1QxlfnjxUSWH3bT1M9ezbjFUZUDV67f6OD4PvEtOs5yHfo23obzaE4KkrlUFD0+doFsUV7/6mvfP3yO0+qBtw8FcyAdu508qMAlfSfFjTkG1E6TbWuDxCH88JDSRpLK58wtPiCKKvqUzm3Wvt9naI/4vPw1+V4ScSpuixaYK1ivD6TId31c+OjGGIvZsSPCFf45DGozUw7WXtcmtBjYJ7ULmh9egGRIBU+FveA8NsHNQAGxXeVtiwcX73SVy68DLqlLk0w7QNqJybMA119Hdq/6mJocI8hKCLLhOz00CmiWWS/KE8+PT9B8zyXlL3KvvIXEhWeB3/vcnwQu7KA9nmHs4qtHuUHcQa5H4/y/hdQ61Efp/4P8HVXmETL7p7/Obj79ftquDc5NWeHdJmQmKvBMt17VXgH4RfsZneFOpQYMsrQuU1HedknsuZFpkJ1fVpPm/9mXEwIFF0F7yDCem21mzjOrpqCqluyOAAFhnBmrr4WaOiZF59fo1dlfWS+bm/9FiUYv9Ha8pH2ACFj+wBM8ANo/Ha8S3FlcUlwZHVWYpgK972OEWIv7ZPm5WIfjHOiYJrUGWFowVxromKFdQEyVETJ415dyl+bpwVt69/aBdw5P8ya7+u1EmJ0gu20MPz6LEvmt+bFerMdeN2R8gV+17inTah5TqCsiUrrGEIVR+5forlmjoNr1/QwHFzJHR521O5YpjVYttltB0LutzOJZq0Hv9+ZqLdl/IUdigbQFfqLXlyWHpcaWnlWTZgY9ABgu27u68HtrmP43o/EBVN6f+YTtR2XznU6RSqJLt1//zKsaGCgawof36BW2yPu2FeChADxvxZBmI2B7eMJtRbeePoEH/71athjY/9AxS4rxl185oxkPgYcA0JNX9LraOqJpXLyFx3oetvw4IHHNRB/cZ1czHu4kRakrhl1c27XcD/9/cM0DR3rx+OO6QiFxhv/X7RmxoqiSR3A63tNQYWKR1Fp3pH1RO8lfjaJAWAMtw2FpmcP5L8xL/NRSXaFuhOnIdBuFrNEj1YTcqzsV3R5fOuRV//AtR3/nkeeQZB9d9/ChEYhEbZ5+9kl9LBu/sp+JaiXQ7wr3c+R24HHovrAzNNR0I18ww8zicMhEY2IbnOWlp1RUojZF+zAhoGj4Il41bZ/h7FOWV+nQqElscgn3JKkQvDPB9JSYrzBaU64p8EazTJmt3M8GCbfiT9H8CXjmrNkvfg+8TCKUHjSqNc3iCZoefofyj34ZZ5aVzBILBSiuy3HK75/5LX2kfeCkmMdupszzB8wmeVFuxQaH6t5d37+QuPMbvhHmtRKPM72pm3EXjKYF94GDu0tgL+PjWWnj4NJc7izQAHSgbZZalSTk1GzmKq6xYriTkTepZLlxqtet+qYkrZQp1j74UHD72R2YdPvf5WTSveuRBow8DlaV++p6BNzPAGH1vnfhINz5KoryICM+4XtLx48wOd+ZubFY6en/4Wuvm/+dbdEcGfmHNOu02YS+yXUWW23xx0oAczxqnCUbJl3WNbyhLn4Vjtrpq9Vqh3SY3lKfmAVY6JIqBpy6hKKrlx7nQZU7BEUsB2gm8xTxKNwidUtI8MuYFaMQyPzy6plSyO6XJwLRE0frufUCg9bnJQdwMvMn+Zrc1puDSw6M6RhMrJzvj+NV5BPfu9bk2T2yjunhoRjMZxYf/UZ3nMYWhMqHNqpq+drZhFlzR2iwbcNf/c16SAWZp///sXd3zDODAvcMhNfkJRx8yAGfPzm48FrjwQa1VRwkV7SxOW/9+4tndE9St/AGx5Z02O3Rv+gyCweEGDcByF6kASIrEbLX6DPjtviKxiGDbsuhkpvjmSnzu45/n/b1jqHHch9jVLcByo/INZkkpWCwk3n16D2f9KhARzg8bTfuvApM3XfB5Oa8ffYrHK///9cRb/P+i67NWjw9qEpr+uZb8QaOcg1DGY56/jNTnv5dovKojuA0SM82HzlK28ux2v46aprhb5xkGSjtEGeYNX1nmWIqtZvbrRacFSMDfSxRzm6WHGcUoahM/l8UzuVhrjA1y9KJvEQV+DIygWQNnKSV71kb1fD7iJCDP1HDx+bIKKjauJuxhuH3gYp6yrjxbqD2mpsUOBgmVNN3s9Lelmnt54mkDVVXu/1lvWGv+4lGUBveLuSsoNmok3hZlXAW5Za0u4FB040Cab/QxqMbpuvBeDt5uCCI+XGCQRFY7Tbbyh4U6JafBv/PLw+Y4wOEy9nUuOtHr+f67eavHmtUamsPYguRitm8+evTuSS+ZKNA19q5UMIv0nnJAPDP868Df5cWhXNLLspq1zgGUMpeE+SkKjJeTV99jjAyihew7P/gFHepO4bXw3Vhn1tKKuydXTkuCmDqRVsU3PMjfM4SqfLaXPzLISVWLhxNzniHLUKI7bK71OZpd/cZH1rt4kh4X0KLm44XeVyfQDN90FPk0lKi+Gjp+0Xyn/qr9DZLC+ydLFNKpD9UO8cmsoP/nK12b3RcVJrfrZzdsl3l//99mBqqF1KK3eh0PTP6RKXyezXJ7+c0nfJosLsiYxGMVwJZ5vyIKLyumWszQaJkv+gTUgXeA8qapXtuQli1VkD2hTANTMQxYgsHp4eH+TNf5aSPoHWIaq61izGd84MqA35si9ve3XLWXxTObPSc9OVWZKM7060+bfiplzu+bD6prc1o7od/jTsBm55MjPcIKDysj5MiwJX97u2vPnR0eYkHNBiB8waCo1KMYTBXcbf/n1IrsaXkyvjEjP3zk0mnc3zpnuSw6GfhNhmfbPqc256cJ90ZXu57YAD8MRpRS9A1eIoEaWyPiDjeiM9CqS9rUjTkPGByFcJGXsocSiCxn64TJk9CYtY8gT2rL+tdCZXaSqhdDiF0d5Q2qgxS6+4iWto26BVSUp3Dbj+VUtlYIYB4IkgTC6TgXXQHlHKl6efTYjEuYgvd6IGm8XGlu7/R56v/6WnLrLo/LgkgKQXWSZtiVNnVKBkUmsm+ttsYvvWXMY7NZrZK1+6CJLJkfdmgofZA9wW6TaEuEaldpIdndlO+HmZXjlIDYEl/QIVy3Q81BM8C0Rc1Qyd3Yw3IOJOz4/HLszkN9qpfPTw94VUa/Y2SFxp8A8QTA/6E5M0fYWv9CkCSuVKKCpFIFVB8dkRESiP4HpP6VQ3WQNdMherLc2VoiUERml/pp72WfZVxRJC27cKuK0OF+ZMQ7XAEBWYH6A0GVpbtdOlRKcGfFY8xq5K1CimAvFuoa1tOHzyy+/5oVefKIT701JZ5lkORg5lLmtrpjbqc8mkdH3d2a75E5FRdac98o9AxrgIGZs/9+zi9uIK696BY8q6Vbtuk97rh7zIDx/e0M5kybjt+eMonNESXgsqZbdPHbp5u4Cp/JeBTa3fTfwIods4QAwkyzviWWiTv9NaI9JFpJgGg7AsOn4D/9wncgdmNkp2AAajO9vb7cbv4O05O+rjTxe77976IggrtP6hH1cx2KBHqmF8KwBbXct3zm1oWlC1GO8MXfVTRYYCPXipVD4hsDCjxfylYaymb+P90SRRKcY4jd+RULzeCBhd2BfE30K+EQisyMVgJCaocimE6QDeGEQYreeB5HnEGg7bgZcK4QNMK6CpgrcpWggbUEWSMp/iZuPNBmRz4wHxFLmaC5mHvcTdYZOlZkBjJ6kwBonNwjNqAUE6iPYuvLiuQJ/4jiB0Sy3lcCh7hKA/F8EwygpV26bG8h0yNj96nV4YQkg4uvGN+YXY4Q2HhnH7D//gfzSuvyf4Efpcdu/mdEmENYRG+fGYZmCdo0sS6Myrd1HVRGJYkQd/UfsyirdFHBvcY5Q/UiseJdUijQ6eNK4IHr7Pkuzsb013k2IG4sKYtNSfRCENCYGvPTNOvUqhP9GPdeaxnDZXXxT6X7QrAmwrB7ZfrmJF1BqQW+UsthIQ1xyFj10orcFtD9b9qLGg/F9FCUxYxwskfhLayMGgisfT3ga/45WYXySnR2Vt9nFrQsyvnuz4qqQ1y9tLAyKczSDYHJoa/vgiHvp76hNN5xw5Jo0Nf+E8RhpX/Ls2ZhNalphN7d1C4JBsqv77XeUAD+/u2uAayW+oEQ13swE6zkv2IRAQ6ovrYsOwCvd4YcsUhrvB4BISreDZfbAgkzm4IQALsoAXNnUAcosmYFKzcdqyaO82z4B1nVf1d5Iq9y8e0pGgjIHqQZyvt+uXPu+P8XzYNGBpBOjWgc3UEcAoejn8YQ2oLhQzh7S29wtgYP8U0FJZsG+Z4Uy82rNlNNovrz/5iUA2f/uJlmpuE/Y7l14F/mb3sgFjBX1TC/hL8sXu4wuJLyA2yH7JMhdUB+0gvcQWePjQzsnCrR/6/i/xojVWvH6AY/otMPNQhDT4ud9IcDfUKVAd7P0OJ0bJ/Y9uFeHWQ6zb7g7nMUEzB1BweCQmNoH7yCNsJ8ek5YvRSaUCzrohZVZcf3iNG5CW9EY6nsJZ4q6fFQoCy5fya0RY/cKVn9m+8VXM5NFt1AKTPjM+FbQD3OiVMq/KyFnmDeGLtQ4eRb7P3BkdfBfm6TISBUV2Siq3KRUqMt9IUYBIf/bDN87SYxBx7jXzo9UClt/VCiDSHc/HCGqGnKUspVvVfyqFAcmpEfapTP1YAr86jGjY64Y8f9BvNwYidM11kNSY2mLcrG7MlKx/1RR1131tVeQ+X3Q47VQeyVgGY5YznRrJ3Fa6A5+N2KCShXwxbKlg/dqXaViqyW5qIh+pg4dwgH1CVGrS6xErQSBtsG2xEa3CaEBuP2vOamG1d+kUeWbDv07t6LVjBI7sTpFZwcPXXmFQe4XqXuKqW9nGk8kTZlWLugbo4JU0mVSoIj7pkXnO9mV7WPdSOjl3mpG8EuBNknOtkdLoBMP2D0jKZ1C3vpb+ikBqSp902NZ6hl/gZPsi+cnFAANm6oAAy3xuU+n1UHK4tLZ8nx1CbKVx42PDNcaU6ZuKYkTgQxvedw4OZs0c+qVqr73XbKqxCvFgvnhUl4lJeR23RV9vc5Ro11zmjB+N1ZqRA5GgwXNWuu7yg6eQVKBBrbKQ26h8IZBIKk0V04/QaRVGc9X69aQzlRlVzML4XKHaNHr7VDuajyFpiJqC6glvQkDHMstvwsmEtT8ybfyvZd67WgtWjxYL2WmiJHydR5QiR4D6Zd+epZtde/Xog8bVdNJIeHkj3WeIGjDs20dEo1mwZg1UDL/APsJwnzWMm0jhJGtcV5eUTYuZZw8zZ72NiaQ1Xp96APkk5qHRgOnsnIopWiLXnKflA3pTiYxvMUHQwZt9eaLlCAUQfeOpnPmYfNp+2H3BNrBRKBJ3LBWImZOc4wupxEYuV/Avn69kTx7bXesVXRXgM69RuHoMX7QOf2anelnLSTZaabG0qis0sSsHPAqRDR0G3CqvLK1rrD68+PLd8pQeIrY9km2nJ7kVKWOaar6RCxgtbSeZZyCNamShbYVe/p7gvpudfUJSRfzcdPDNBmxs4fCYDTLZdeXSSoyrNUBaGFYRmgSXqllim+MTIIWX1mwJjUnWoPAeugChooTYPrE/S9CKkA9Tz55wb6K/OdjYw9nSGocWwCi+ICThuX+h50P9Ro+6M2q+uahptJY444uXTs1UHmVdGBAybYpr9rbWJSx1lG/8c5w3kHWR7XfW5s55t9I6JWSbN9VdPyJ7bfc9cPh+xsI2LFWXGshQLh68m1O0wqmYvU3UORoAolztRQTKi+dllxTrWMYX4tkBpBU5/G3soIKk22pZaSthUjlTsvk1CKNbqW6/krD6Oxp43UFvadnCFmwDp38ysQLBHyAusyX90XDuGzXvRn8L49SQcasQjZ/adR6kloGHK2FrgGjI/wAfztY49B5E54NQZZvG3Nck3YAF4DmCP88An5AvY16qRv1jbCtzFleCz1qRNPB/tcSpb7aUof9xPusDRcUNtiFy66lbHt9Bop4GwHC9Xe/Ug7LBFfrirQRynq74reUWSUKoIcDxyUTEw09awazGqf4H88Cp41UWM77hZEfj+gvvhIO8XObEKMhbTItGiKGoCnDf/mEFux0Cd1BIHP3BB6CUHTx3l+r/v31J+WuTFP2LHqzsYHuaEeTbcA/IcT6Jpg5ztQHrL+nKI/721ObApOxYJMZSrFltcY0ybtaDaK+ictoHIqRcnD/3Pqkmqel1aSKaXVtMliUscOyDQZTfAIzn59OVGFqdUvzYrMcoHL2UsYjDRH/5W3nB4YS7aCZSKA6a3kXGgQ/wuLtfa1EdfcgtsYJhhRIhUQqtn5lhxxyZOS3hMysTY9LymFevelcR0qdm1uKh93+ZIQJWHiFgAAC6mm8xljJOHCKFkzZlDgSY3xMT41zXUICsjsqEvYFivWeRXiidm5Hj6M6tUYFaTN3GQyn7OM268Glvd9hdDUUPUm2iCzOUN3r4Q+/oiOX/Qvc7abCaNJ6155c4ufBjOh4RZu4XQO6sLjkQK/J7Eq2aZlWqFKWd6Oo33KMGTAmJ3p0lk2/qT3Q36rRzrFPmHiKwjkoRiH9KarlaFcpeZQ3e/63ghAyZ8eFHjGB2JQweOg4mIkKZfeZscQUVjMqMIEuKfLI4Bz3LhUuMRBUDTadQW9Uvi8wtf9x4M6GaYlwj0r9BHOOyfCYGdghikt2Srg9xMvntqd9l+X+CvE5f2ihQfU8QuuwblJ0U3tPdBQOOb1HJqGVvsZP8n4UFuNkUM+Pvkw0M0WKeiIQRN2920GrkI3Uft5c/6e+1FemecqMrxuPV8YFH0D0to9zMhCOtDQ71TDH5/PX1okqfG6KWY2oY+cDdA3OBqxSfQLmb7O32o0oZPyTTJqyAPPDunqU3AmwiTOnMOabRVeR7mPG0HXcpPSnD7DWMGN3HJmzmb21R++ZAqYwAKT7VY4K0/ppJpRAlDOmdkPzkYBRf+KA1t/G0iUqekFI2nGsAcStE62b8O0apdMPmCZneGVxqgml9LeZd1J1lijVLqpMzQlQMl7WKzkNWdkgUlIc7bwhPTHSUnG5sLFfE7Pj0lCGxt4rT/WP2sqrx/8cZycqRK9iKsc2mSibcgdk5qVEApbkG7Gx+3lyOeMoQuemKCv71pj1GN5ml9rfp5R9xxai9fpV3LNbO1/WARBTJ8biDwYxm9iCSIBq1kpuno797kR3x6BfIA7nXXHzWCMTMrRM/ADPuH62nZPjBY9yyVFwT4JvjR452AuvTb1IjfTGzDIUWYltT0d71llt4cZXP/2EAkdJTxPCX+Rw3PCeEZGWjwaL2n8kOQvs5Gri/ibS1i+5+pM2v9wwSZTJYgQfTdeSFyzzMXyMUK9V0/QuYqtnfnNBW+ktnVXtXrqi94WmfgHV2PhMBc9nkp6xj3PPBCGDBeb2CaYMT4b0YkrMRGwG8Ig+l7j2hktk4P/ZQE3OIxAF6p108zW22HSI59i1ELdW5zxY8Bm9su9qTWt/lyMGF06ScvOFyn5o5hFJE9CDsiYHB0hxGy0S3jxTwiFuIfZ+iUzMR/mdZKamokMM/StzkB+lH+hXc2m97MR6u3hoUvyApdt/V0DfbU+0GQY22o19Ik3nDWcj1zcLV2YjiIn2cS2ZEnEx4mBAefcBvw2NXEpTrBLUt9e8+bmVQEIZ72GSiluTaaVvz3D3PvVqSd2+Nqi2m+v+djqo3ru6J3YFlCSBe1RvXTCeAOJifGbuL3I5UPJnzwm+nRUW8KYCj0y72ydVFvAIkAwuxdRyR0pjKiBiJJAiIDd8RAptVqPSI9zwj3crTow91EybQ9ckBDqeI8mkoiCUAz7g/2jIwmHWT39KHXL3JZ2pevFMAANg22fHinfufaIiXH4kwUbgAguVI2rUXYNh43A7lWMTIoJwuqzLKVDWS/wc4mbW5GnNRAUb7xXWbA8Ks5QWf1dy3H9rCnoOLM8mSirVYASamkPFQ2RlRZISPOX5KrwzmPRccYtSZPmaQNrZYvd/x/yNeikkYvf4I7KDLOa4CnpSZ171otMHStwHSCdAL1dN5AQymtrO6/JY/nl6ljEqClYZF5M4nL7fzVHyhOEY2chtnhT+7YeFXlC7pkC1cMv7mL3OGrRFHbHAiJidXmcWZF74K9Wa5wj03Itv/gJkfxUNmLmY/lXQ+EeO4rD7Ks4Zu5MMLLhLpOaj/e8oyx3LyFFEFsvXZsnqZcuvpwg8SarnSD/rkzTxZHWLDkF8ccGcToYISnlD4/hqmc3ZnLdK4fpfSRuUSzjjyAMtQMSmFij9VKb+NxD14SfiGhf75yxTRFhwX8SqPvtNYm4FybMg7HbaSNgtA/8W7HiuC2LUGNybO8C9O/gnLcNRu8Uu1/mKgGrL1sJjtXjIw0iHlgeLQDFdSXC2aeHns7rrJQxCn9waLLLBfS/qkS2M8sMpagqDLHJ39bav7lEwqT77b9CO1cnY9BFxgRx5UmZ9S+n7hMLKldz9AxbhLBrHQbrp7ThDV8Jc7cbso33THEiap71toysfshYcZqlyYkjeky9gnO8XrGJrCZar0lpkPvEetLtHKOMq2p9ahfBM2fEhNa+DQ5aZbd8XXGjVaK1jliHEEoMAUkmRwyIDlLbyEE7KSCG29wGF53bGI4Hy1lQZ+aq0eK3OlqMC1Yuteo5mL4n9iDxKqJEZryfxIlnjV5oGe7cAbyAsrxNuXWkiLyw/RoVu1RCGWEn1s4PhQVPXqAOFlUqV4engnmYFCpqYIh84cImaNjbwA3eDnFsQBV4R6RAdmerOiLwRYysXcvzi4/3so1RT62XkvhcxuvVLOZ4nj7NzGeiZFoCa+G1KaebFjMrzzYNlekbMBzbmpbWtEjk+Tzg29fkZHIWmpIuUZAYEwgYLeOkEEkoj+jlQFv9om7vGIE9sfcK5tWd0H/dplkDaHDWuIzIP+/KqqJXuXso0sZpqIuBP8qUpmSqZ+Cl5R2KGpCK4Aeis3Vc/jWUEMTU2ppsecuuqQFMRRwuZuyt1FplRcXbv0EdRJRISitqobSI7WayHanU3HvU7Pvrd2L7pfuFfXG6uWho2hRiUh4m1zyz5TSM2djNGNpqLEde2jbvN0k/C8Mocj4zKB0HzV6ngXRgpjFF3OKFMk2iE8y05P6Gn8nUUal/qDkmPFRfktzNKql37crjV6Ui/XENvnefARW7tVJ4eDeuDwVArzCQwB8ObJ7rISE1c75wkFleb/uwLfl989IIOsEtjAX5eqxrSCJZp2UEKb4ZRoYgTFEmaEPR8dDfZ2rSmqiQoYv9VYNCdKbj1omyDXibRzUQSsG6tmb4967lopwiGXqXaXZkLGMCthOjuFhYCY1Rn5E3wS0hg3qP4SVcknIkXKCAW3lUYk83vE1L9VxSURvl/xisHUl+vWAOv5sMbNGqB8IiHazooVK32xUuYFPEgfU/ufeORm9uu89I7qOFh04sL9HkD46/mJHQRTpagYxwvn4M1xKhX/KmfknLjA+9a5NPmsLb70MxMwDfEFPml2ai5frfXwA78a7BIjd3o849CdiDxcFcoPKefECOHeRqPJ3qlYmsT5xmXmU7NtFbBGm/i6AO6N71w13/XTDzOc3geSOSshkBLfxECKJRaRjFOUqmjFitwSu8FvlPP6Mxdvewr9Hy7TsJcnz8OKkIg88ZS0jJ3OxjnkhObDmoGzt6A9qWVz2O2N1t0Kcle2nRFNPhuMLn1QimjNiR/bpILVAicKjHLPEkS1QogeXUVtAeCvw4wl5ZOKNdvTL7UPydbiizFYh2/fcpOZnLLVrNSUQFQLvzzTVbWD8RSpYaL5ErhMlRyYtDx8xHB2UA+ciiY+LzLkZEwAA9Ufay06dazB80Qf/iG1zlmWCuMhxUis+y0RaDNKelLFQVmEuVh1rbR2kNve4zeOsvK/H/BtmU81VGmLasz0g452dMi7n1+TR+gtJ04dkHshKI+f62NfzVNctT0//hmXiYVIhvz9yq0pMxwGD/FVSKDUEpI1DMoICN87IM49xeiTJLIBIaIEzLJO77mx7En2DlbeffNj0hBMEwCjQvT2Iyt+xA5EiM5RoznK9+KxYQEwyJQMDC2BW+WQvMtOVS4Knd6Kkwrht72W5oYIRibblB4rK5Do9uQChwRL0u3mR+LgWIlgxXDtG7kmkpPS81eK4RZbXsOsLS417mE2UZT/YB4blFy2LqzYeSL63v8vhFjhBoVmV3gsXcTJPbbHQAHYd+igzmt5emegaSc5HaKD6fKA6m5Z1RNZYPhcpoAZ0V0hRdFskHmztabG7zyfkp/kYRxkX9mvAKiBFYFyk/oGa5lIzHtGsh+3UjxSKUsEm29S6eib4V/PIBX8W0Oz9SaK1JOEiRHb6VRhRq5E0GyL9dP8UCSYzJaUMh9Y626NmCVt9g3/A8JNtqOYtwh95/Y0KW4FphrZnA2yF2cL5MSPvwNb+Y9F5fJDzv7ud9vFYIrQl/+dEs2utMPJ62URJW4Es+PzKTd9UQm8Ws7foAsdu/NcXFcbFTWgWm43c0EJq1iMtOddenHgvi9lJnkpEM5V5qrJDYEcJ68ScqQiRk/I6siyljd+KPcpmGL7tmADudDyENwzbtO83KJ3EMX4Rz2aiqzUyDFvWxqW2AbyE8E9fhyiwL9o1c/+TZvouuwqNJWrIEm0mDmu2Y1x5NaX3F9a9uRZsPZAt+ufO/B1P7gTizG7d6fpcP8tWdMBOSqCKKwhSZR69sEkSF3WNpLNjuxEB3Aci5qf33dbxhwojBCuRBkaNIz8i8oHPOQEySAHyR86ddu+0ed1ketlInKl1EntQoZAJJMXB6WdEQXseMNmZkOPm4YpKeJ316E3orh4qUhXko3/lsU23Cdk9YPJJXdpyiu9/pLZ1oLI6wyrfNG08VrmrSDzBlDyzKvlMTY8B9vtVT0ay5Isl9A6tbYbBFaBjVby104rDQ6nCSKrFF0jlNyopX0HI5SeitlSkTEzJ9BLAOpCneAz4Lbm6nXFFEBOrcF+ruZ3qu6qA59Tw7NeKYolbN+TiJu8SGTzY6uf0XaFCqOwMxH+NyxwtA7ruqnST8H0Y3jlCvVtm82/63hECx8CIeDnXvPePawkSJWRCA8LaWTlSTeeaBehc+ocLbVXMqYLQS3qSEx1H85k1SpUIPGgk+zwYA8c3pPXNvnEmDbTFhGFhUfkQiJmNPyZb0hlVmtQpaqWSadWEoOeI7cKMsl3TH0VfZC+HKaAMKp/53Fo7gMFfwAeGE4UhvpuDp10+z3aksdleV5MJYSzGj5o3ztEevm3GzWykzwWyPjHl1Tdy8A+AtK/7OrhAjiKEakv5o7URGqStVk8/ce9UMfmotfEEZMsGbDq3nrpX9ICKxDfMlOVhIhTUpnsiJOwXmobmlhHEhN+ag7Ai/XCJxQvPuU5a9GlWCZbZjb2KOqqY2IgoVS9OLEn3br145yx5d0HbjU7yGkiVP9ktA1dbBnCXAGbOaKAJjOogrqWVeCCwQ5uqBNr6LidCm0lfj4Jp5dMV8buRV9bOCm6zDFz+Bp3hPAjAe5lOxpjxpW8cwhbMdOdqHpNFp+HC+sTje/zRso39NSK44F0uOSJQ6tOR7uCL4C8i7fihE6Rx2agpPtvpaCurUpl2K3T8ed9GkrbTOwEDeIlx9BMeNWoGV3Hdx8G991PKh6jgoDAbV/2Gcfe/B0Za7ySH8s5pDXmz4YbbeWWYSPzt+5IiUJTwOqc7hgqwtzpnMhdf6nvEi7xG6Ed0lPXFLWCVAWAnxqerq3mrCuGug5w/Ntzedp5rOD/KJglLkIohuFhRRuJYYcY9xwunQoSdU+tre0OSgKHgAUcvyyGl04OmhznZaEMa4bdRcDU4yWNNtyLlCgfsYEP+cTwCuVlMPi5FjABW/7tpNiDg30/0uyFE8gm87xNHlxFgv54wAoNXAFgmonfn0+rqr53d/M9Ina00q/g6rLcnv98UtFL0QO4w9Y5b8dEPnNrYZdJLj2alW+EtHLSc1IyuUjgPS829n4RMqsBR3KSa23Je7Fr9K+PrZvQ5S8DHUxmrsaA7Z58lDto8yFeRbvp3U+C10aDFQxyynsvPsvJAy6jwSTk4mdS3U+vjyncLo7vLyBmhZToEgdUCQJT6xmak9noc8Ng7VjPTrG9YsFXDXIQNQfRbqozXKI1LSmFZsoThCMvYHhYXYVp0t52BLKvrVqU7NsWXZlTPwuoTDRGDZMP45OTz5dlu3dzJuzvmK5GbZczzsmbQsq4G7Sl6UIyqqHDTRpJn2NgXm5V4Vii/3lNr47WtaRByXaDBRcmnH8jr+AUgLES7r+H9+3v+OFWytFPrDd71zF1ebGaiUiz1Cmh38n+a5lP4eeVNLtsmZs90BDW6F9ak8hgbZpiYMqkygltoHJYE1uUWxFxKq46+axbjR1faIyR7j/KiMhGYRJ4m/bP9I+HCfyr5qVoXSFOqEJe+ksOLsShH04nMVlVU1Mp5y1WJwH7TQgYTeaLDzN/Q1T2T+JCQx/3JE/mXcORON/RbRnzCvwReTE+Aa2idK48rXtmC7Xpcg7Sz8ZzNm5liXPbE4cvg2VzHq8+IbrtohPMOMEvC3QziBCE3ziP82ho5Lrw6Qa9MHMlVgqtlt+URNFFBAvIT9e/RQf3LMP7qJZdT3AYa3xK/kLN2se0GDu9vQiI15vz1MqHoNltRCt4uPaaY3wNZnFLI8F9jjBMELebeOnpL66+mO7I7viiNPm071tBHTP4VKX7qko+ogTcDmgLB2viI/F5FQo6xUAbolvqhOtjm7eW0qfYERjM4hRh7c9aZ1nECP32bL1t3gIPWzksybQ6bsKBVueYNuUeaB8a+YJGK7Xgf7SJW6hEdiGNmagIXI+2TvDz8PNaeXGdcXhwZjTWsmWiGJWSpq+u213xJKQUbpUIzVBOVUH1QJ0zub/Nxcp5Tii+LbjKd3BNVciPfi3Brvi5Zp57ZPCy5uzd4VEAhpxv0ZGLHrJ6sgmBE0SBqHosrYhl3iT3eHu6JHGjuiFVIJbfWCN6aX6GBRmvQlpnYs1c8NOo6olBQIJTxhuQ3gXOJeUxgNbsrcKwcqocds7BKefhB8+wbgMr2mkazLxsg2hquY/tlGZCAynvmK+qOp7dbfi2T5HwRR0bId6gWP1APD4T9UpI4tIARWnP6Eal1O4EQBYUy6yw949SUt9qBMotiy6vDUFqWX5c9X1TNvhhQ/6cY/uGs3djEceCFVjvnyM5qfmNwywl7rfaVnrbasf5j3JCDldXBn0FtBdFM3Vfp1qXtjSE7lJg3pW5FwFA+Tb5IBJ+BWgAWf2PpsgipQvLwG7RsFzd18jC2cm+lddljFZrXZ1Lmi0CjpxgVq1BkX0iQowQv6mlJJ02Y9OlHNlH61O5kYYDpg6f0DAT/bxwigdLOC6A9TXcwYnXwfPk8sCbq01fQcPgRBot6y/OMKx3NWBnj5BBQ1UsFytXJ8s+5NYyLi0NK5X2sbFBsXwXWUbo6Q7sb2Y/68BCDcWClO/3MoCsJ3ybw5oZ27lOEPZ5TWnNQvEpsN65so2ObznraQfbk6TLMSxFZJsRWXiB4XqYkPy5C5heznhscfE+h4oWLbGQ0SgaeE42vRZj2lJpjsneI3lnbPLC/pOzzoD6X4vm6SraMHj7NXSdBxtGQPCY63+/iCsTOD422ca8paXeIlnSBlEOxd0ruVoK5EJxGqldhDuZ+BW75feuaJVZShKFoX7zNpk7tPWMG69Nur5vA/HVGybV4ZgJ2ZMymjmz6/2hPkOz1LR4xo7Y8ylnczRtiI+c9C3uE2JJ02OqOqrpXqZyvjHtYu3KDN5f7Lk6BF8eAwqLy2uPZVtWyyU5ehHcexU6MsiJUpe69jFIa4sE/KKH/d5yLMekTH+eB1ZrlkjbQbMcd68OEUm9rPsBi/PJwmuELHnRwK9hT6QDRnj/8xBwTIX/gZUzL9ZuTy9+k1RTSMhZWvny2ELp/eY2jORj74kEminWIn4JBk/RRGBoowbwtMWDmiEorO6bkvNgQenV7fxu46znPGNsy1Sqa+aWWs5e421lEmftDhB6KHrz6NS/tLGmVu+5C0r358tLbVHCk3StVKJ5kD1cDTeemarw+ZLl68BzCCXKXMPZQuzrysCnQOzgKXzdLavB/H1j+jqlWEuRgm6BHeLRgH7Ak7B3wyc3tsXJ5Ny0GM3h7DkcUjwhVyaUdDoV3QznecVqyie+u8mdxAan8jX5eolJtMkoOb0iJuJm9pVUDuC2eAbyiRrqWvc4U+8Dgrk9YCrtlveXqJn9Ra2eb09pjppELJ2cWTlv82qo1mI7rtqt9mOntJS9ouWlKxlWkb1rnGkbXHjXK/oLBf7Dkx27Dv5mNsuqoZyQO0fLsVzzPd50mr/SWSfJXvFLD3X2wMfxG2zwRwuk3TP7GL6cM0VA4H2iL0bMCtei/mYgvxWo8/DL9niJxptslDwRGriYzwGIioOl9bxVbR+bHMU2wSPbls5rKhC24lEgj6p8OgkRD5XI+j9egaX84yshPDK2SgIwmBz3aXhzb17aNXjri9akGK2fL33zjBmIVlTPi4ZrbnmpTlo58lf9bNlidZVKu5OdvT0qVb8jPlV10MSgXBWeeCrDEzpng/Yf3z0F0h1oLH0uaSReENQnexjoRd5gBGBXDbcVKlQpZ3uS+ZmVx7MOmzUyiW1Y9pojp8VHVmCnhVjs1gc9JUTwfBPqYWQitpB6RNju8OpMvhCHF9FyrJfnpZYqFtcRrsVlu7I3bn48Lo3MGhwCjxLZ7YXrmqdC7Tke0gk3881F5cdLgZhkC8JZ3NSLInmnOP2beI/AbSDca6cYwYkLO+c2LE08wVCn5nWL7AM5yYqCeHU2gU5B2bdnWkvOYtGmndScC/nafeOAZHDUaFEPbnNkgl+HEo5Yn0IC5t5e8xlf02wYrXeSJybQICSCKkpyMghBSwo4vR9dZ0vcwB+j1VGlCIE+M4QLvDmJZqNhN5mj7OcuVbDeA93sEPfMjWptWnRC4yGu2vJgx+9uVp+quEpmk702IO1KOoocHGmk8VdqlkJBjC6gM+TtEcTSls1esltwHZG6n+0nWn7bc8CKoaWBaC9Fee5NhfSWYeZJIr2C9o5V21AGXLzXqYF9Sm4coj6PXEgwkNuH8KkBxwU3OnBVuDKYzrrlZAZ5r5K+dV5sApuNNb3kpvEGwKGzHMGC45vh8opapZA0wv7I7Y8jdN1bi9jO/jS4OCqXwxyh62Wj+3exd2jbDwOcrVIwgMwyppAILyaYOn4DPyzei2kJmzGyIea3/WY5cyAqHCpmhQHkrChxk7G9j0ImjBQZIwa+WkAvZpNPKrXOaguZMGWT7pN4+C9aJIQ+6VDntsLjcc5E1Ryn/Apv0C0jFXu0o9y6OS6Ei0VoLa0IJjWc4vklNUpIp9+GoBBdCjFxnQQnmTy8uMR5wpvZ4weQrdDXWe+QDH2Byt+VDwjS7FlH0bJ77xcfCBpcBYJxpon4UBeAiwzAuWEM+KnxqFyOHIhwzMUi7+g81tVozIV/hEYFOweatdLQp3qSBBV1Fz8ytV4s7d7owCYD2v+dz9kkt798QS80YEW8vQFR4u09K9clW059vSFBUsGBewkAitHrKtFHT43L1i7SsTkx86ocxTnpAx1Gr1ok+7X5FJSqRx6ejZajxQIyctbWZXHK+Mc5zUx0lIsrUFFJCAAxiPXyDLxQwCmvOyq6MatNFW/SvuPBj7wKFGdeL0D5GlNIa/i1ZqFE+twvMK3CtxC6rvyOLuiIW45vS3jAc+ss2lQCD3DyIl4ki3i/kz4mz7zktAJaZ0LDtBB8bJakzrL1NOP1k7L+zrlAt2Btptush9ppzXD6Nd2bKzlTljwxH33RnLUpZftGaW+Qa8GC18ZQXLTjTakXIoBJHQY16iAT9q4L6WTii/uF2n5SceKM20jcyuHEuMBkuOzJd8YErCFe1UM7EabAuhGQF+UuJbh64CJzkHb22+MzrazZiDdZ9snzOoipbF5373TvrJT5D3UUyC5tohfsOWlmlWssNYqaVOLs9h6WpWMq7rASYfRWj5eVZKXPLU6ml9yDF8fbIHwUYt673t/xQhPMHRxp9E4JmAmeLfyNLqrA5YNGT5Y/L58pzCURmUgl+X0kef7vzOEd6EPLxRIlOAC9MaqeB8egFe4bay7mINRLchJ8Jn/JNlWwKvX9CwWlIwvhL2qgiYybB1Wt/aZG8ff1okCGsptIGnwUT5zhrJFa0AF0Safu4rHg8jw2hXvsBJr8htIU/OiRPDXlKCRlHhjNlyUQnIB+Q1Q3XqF/owciOoRyMuARZXnm/tSW/w+vsaV0V7kITTBsSDa572OFhIlyveVtEgPJ8U3ZGr57z/+ffbIBlMuX/UgzEALt7sd4rtN0ub92LUoPdztBZ8uKPs7yc1mT0qwer/Gp6FGqkHH+PlX06oKjDzRj9dk1UP185yLAz4C4li/1VheUf0ZmqLWjD+J4hw9ZtYtNWlfXy8M3wzCcTuYj+0gALgG9V3pcafq/v0xrOtwtJxhexyTdaWtGZW8lzVhXjSiU2nRWM69mN17RYj9CFBaaYAChwsgg54wc7cia5HrY9/soBTnCtaElNJuxzOE4V25ckI1SBWYf1WvBrN2MJAV98Pd53cmVMlTje8WfeQJNLOzoJrs684kQgM4LU0zWDFZHZETEktDUb/6ctbo1lfk25ctP0S2ePjtWv3a90vDmGwKs0L6RHxQOQE5Er7BlHsEoEVQIXcK9U2yvtsb+pqHtxrO6m5mcHI46z5v7lNJLnG7bDYrg5ZuYrPQIda7AOMT/eXzwUcOyAIyqjEsQg05M4IgQ4qQKLAzwK5YzjIw8Nb9u3nQ1zbaUnwSA0Wa05XTs5W5YTQqIqgodDK0+iCKHX5DLoYyB2GwebQMEiIYOqbjqijYV00io5JR/Y+jTJWa6p0AinC/GGMuY6G7QRCSLO5ULW3mJs68gExV4wNxgjd8SoZ9i931VQvYREVu+1muMnyicqOkWaME7wgWM156jKqcL7w9StKbl/rkI2M8CiJybxCEXdg7G5VwHHP0WtnvU028eSmaJCcw2mE71MrboqUA3rs/oBuJeN1wPV+A8/eGBHa8GEy464So2idUS6qGCDxkxsN4AHsI+KaodZm0/+gVgkCpslCLzcOxU/pEjCrl3Rf01cbtRP3B1mCjE3yDIf3uExG50b4smLtAITlLj26AjTjXse+q9hhqwHb2ryrYzY16irUhuFVqjjH5jcuieexVdJ2JEW63oPk7RWAhXbrv89DAQcEHQPDwgQgrgQd2IzolSY3DP6p5wQCxwBTefWQRtRbzHR8yuq6YlCDNQAleUPpTWLaG5ihGXtvXSkePKASZA5qa6lEPsF6LENn+kum+/UHUBKnuHiaFCS2ZY//VIQ4PSNjGRK1bFO3ZyIgTY4NaoXsz4FtaSXdQoyV10NC8zeGWHCz/QFaSpBrp7pSRK+eEkLt/YecVbVzQNyJGR7ETbhy95rQSkBy9fPe2sB6BZNO/mwvjxfcYnz+Apf36y/uOQhOoMRBPBhcHH19UpHVaoKiefqja2jTQML5cpAGTJvmAkOQ25vOKXKLpHH/HhIfjRUNaRDpDYr2uCYRGgOYQuBPyHDBYmbbGFYvjHo4Zl1hYKV1IKZH+kZatycmC3lMSyInchTHD5vtk0QQJoNyAA+ucpoTDFRHqSszrD8z07lZXKfxHlOJ1NaZ+tLScRrxV2zXY7OczNShKIYv4iD0oFiRVk/IDyCo4nYDfcDsrqbTCh4LLjJld/i8A9cXsYqSTYxbbGV0HmFhrEVb+EKS9xRaWwL1xwDH57AOCCVeG7fEoWfShTrZtihyygUJloZgNGyJWTfdnX2qq1zbI6iA85z8Ayy6TfqXUKGEEx9J1PhOKjsnmq4/aUqpxGawiqXyl0tK52NrWHCAut9gGiW3pbF+hpK+65uk1q83SMEpkS5Jy2xbNEULErU+hisix648B4dx3pkDKcA/SBPULp4XlJCF3lpNiZ+lWptmus/hWUBResl6AxvG2+iuz5W9Xs1CJFKrnaE356Cfcm/yFnDY+1shS3QQk4NWfa0A6nKd1X3CeO5tsjC4tH4Xk4O4NyrtVrKE/Z0UDhkB/Pww6TQD2exfYrL8YQpwduHVSEqR2b3yHSkAE0EnBxsf543GosEL9suZMhKit5aJ/17GX0dELfugDLujAg+/A3wPoRBtlUHDDcObCLdNRhFqTYAzDl36lmuPGXdNNLvK1rDxyjp5OPC9n/KzzLbaOH44cmFtl09uhVU+n+EITt1LdP2SdfTIqKQnVePuc1V+0yngipkLsZpFXfS/hmvHOcJfs2HBh8C24RNg3tEKFflZIDJnva2Sjptva36r00RoaiZlUTZ42bOkYC5BK2Y3/DVFBoro+yhGWYCGrp+0K24ADMv9fE8Gtws6Osf2ejaNfN2rowqmx6LJ5JX2vbzq6+/N8pygwgkQn2BgMCaRFLs/Uaevujl+I7wsKnFna8aaoB9KhQ+no0kUL5CQ6DPaPTrOU5Kbr212+w3zXuB+MoCg+PfVZGXaiDfVg3y8fz7PTRbafLYB3hS2s3hgkC3OjsXp6zx2L5wuNlroXMo3rAm29ZbywpSWId//OkpnBLp0PoR9OXRntylFGkiKGWWbId9/70EAC7kSMat2iSaP3FEO0+ifNOLtI6McklMZwTbh2GxNN8exlc9l7SFZXF0pQsUDexdVSr9+uCvgSczaAM2wT/w0qDS9ZA1lBtXDLwNKPV0fnkSEnv/t2U3YAYAVMALxv13pz8kx9pHBveE0pGnDoTxWKe6t6rOVN/rOBZkCzSN+1yC1s9bU4cSr8p76lkeNrmMRDotbkTsHZ1gWy9dQupdhmbW3aLMD60G14lfsqV2N8UMZJImcgHUUIjZPoA96pG3Npk7sGDMQwwQzCI3uHOYcvOTuKEwp4gFHy4S8uAmc8NKkShHz4fcxwcHxBEwKsnJWlKlJkNi81+pMbpM8MJV8hrfXHj5rkJfz0aiYC9LUJwkrHPtH+OyLUqZv/U5QEvgmPwc7DSHcmB/60herumlI5k6PQd8yTnTanS8tHtA9aOyYF4HVGt14+XWVxPCoeZSTfyaXk/lwdj4e5uDIVJgov26NoFNdEOThbR6r2yCSYmB3RgzOHyV+2zyfcnsXzqfb0uHWgPPi8gpKKDWv05Mu/jT/ilviZqVNEw6tlYK8OfJ4zywwDei3YtsnMsIjaHp/S+1yg0XHdQnyjkpvNpo9yfLC9l2i9KyIwEbSajQKzUlg6csUYYxHoEyBFnIs8v3smn560hS9X9aJSMoLLdJI+ymNcmt8fbBlh2zZsklDgHCYDFsCybdRKOlCqlQ6qL9OKrq6V0Ugj97p2Q0yZEYEO2vTjNnrMXx2Gt2vb2lK5WPmu9F6kpaS9cYbEPcQ2CoemKg7RU01s4dtDNIiEqjosBqYF+7V/jLODwVzjtVlCK3t4hRiyLokALbYGqSpR/gs+FeGns3cVr5jUTWXVQ7Evb9Me+/dWH4swDwCadQj1H7v03gyv9LWrmCuTtR9crteum6rxBAPYCO9bq0XrUBzI5xO6PLiy9QCQnfRqJlcyxiFYtO7gg4QuiqpNUPcR4785wTRWhC8rdMGR/5qu4QOXThQT9krSsLZIPkszh05LizkzhGb/sJdWuDUL66OGKft6wyXB5iJFR/X+RW/xgZHBwGgYOAU6t2pHEE3RUycT1Gg52d8MI375cV9C5qGQSggy6tvPrE2gtE2D2jud5U9baPkbWQfShZs+mvCrEbEBSGGCwDA8kTArawEVaf8gazVyUa0PRCkOPk1Linl+YpjuNZezbI4K31K27YqF2fQuuqA2+mSe1AfIzyZ1ZM9INGbYQGvIq8W96dXRJELAxNdYHZLI78zxMnvSe7yamhbZgKaCWek2GsYr9srlxcxn3m6bZu4b9D0up8FmwCz+mJLnpUptUwEbyERl44V7lihAdbOsJ0Q/Mk8j3ZHX8bOnFbSBcNCgm4ySg7GwzmVbe5B5HlhRIV8WUIvnRCXF/MZba570x5+CAKjB8VcT1Iwn8mR2U+9ariw0T1bdbSo4RuISNPA+UdGGx7BjhcvlECmKhJDY5xDpDg4vgthHkUeLggibYiEsM0gbJ4hGXSloeZFEkjGLHsSmhPIR8nszts6tIlIgud8/a4+T87IlBgDg6lpQYT6gFnRfivwlq6vr5jL/nRuOcMYZF8hj/B/uRHPM2O9wKtwS5eu+WHXBr1D05zUGnz/SNCGSV/75O2MbZRQH/KDS9F0zwknUD5W67/7UEA0T2Ne1VQeKORdFzE/Umrq2a6yLpDLx3xgyVMvIfCpccnKVsC8b313fel9Agb1lnfn+vOXrzerlf0gSc/J8a8pRztmi8PWBxdthJtsSTfjr12CfxwMbWWqEPuNKN37jHFqB+VDUT8uBp9Qh6ZO2kMDGH1PzVdknUpXHO0XMkB9V9ALnCzip46zgqpy7EjzX2vsh2ip2k77CEkbPYSMTeCna47BaikkuSexkq1CB7MYj4bV+LLhqfBE1mu1JcDZ58IGcShgHaSEWnsLsBD6idXZpKiIWvpnF6epbS6rq0t8yLX5wKH/539L6oiL7Va4SvJCLe3KlksRyD/ZRKXTgXWY+G9eo3Bm0bDTKU0IrynrER66Loomhu9GqizTPOYIFHpfBmra0NrsP3Ondr6MeponizMQpT1EFRtyE3ntgLAPcUoN8FXSFIYUmYY8YPfGI1hqbyBjh6Wzsb8W8ZQuLX1kId8ekAAnQLjtztSwFvJCNaFqtOhX1SPEkYTuNadTlyodrM/ykJkBdqqJ/POQkCKwwWXbdXs/ZyvrLbZUn3zYulD/aF4wXbs58Vto7c0WBwuLI+Hof5xxxqX9EHqnmDOQhQmfR42+1p11yoV4L0Icdoi1B0y9bSUGyYb14gfAzOHyuy97eujvd7lDGeQmoSIeUZYMkWVLiJzB04aTPSgp/IkaIHeeX9gJ4MFlmo+rhVPoMLKjZKhg/1Tef3rufCkX0pKbMmAKTwsZ2TOtBe2BPKtO5Ws7lSezx0RrGdJ+SWPJst3IgAa+73IVo7+P6lrTKJRWk2p9Spoz0qrqkUTKBK8gsQP53Y1GQ5WN7YRBtlRHkpuRow/g1Id4TAASImrzsIsEtZb1T+GVhxGdOp62Jhr7rSOB3csGQEaGWHj3nI0O5sXETVlOYU0JSaVWr3k9493dqT1K+BmmoftwMVbaSZwEqbrZ0qfzV+pEGHKB1tUnKsHoM6b/o7p0RwiZKL8y21aC01l5wrzacuwS6MpUVepM3RkEpWOdI3Y9kJTBDVfsHEL5hdn533llpR8kfXRumzoo9FdKJwUytWQy7+wLzMLidgTJWAkFMq3IGLjQtnH3etXXGx5ptZVrN0g6usBsIEcPtvb60YxfMGolFlMNLHXoW9jghSsARNHGRq753btNmD6PaUfdhFPgpSQJWzbLg8w80NhiemV9w6h7tzisuhe3HXuqE9YgHk4cwNvPiJwf3Q2uDsRMo60cE+ej1Aiie3gzU0xSCxXHxZ9G03/pS9jij0M9OeevfvwJQlNrzPKSqUW7RnHWKUo7keoHjAJxceGbY9DUN91Ku3gsyZdj2bORA+O8FPDkDBinen97DypWc5UpoikWMuWm00T/RQl7kJt0cxQ4no32fau8Lbe3l+MRg+ab5rBI5g0M5WuS8kuDNL1sbqZSjdxDyXUX/vXjSE4fEGeeoURgRpbJDLBnTDls7kYjxj6/ulqURFcDIWrl6v/zE09t9wy3qI3lF6UEgtidEQGoOanGXvTMMMZkOSUyl7RmjqBP+KKvuPkHR1Yy5Pc4DneCHzUDgRAVMO+4BAkkLZlcnf79gtBZ215xJF3pMTrGN7zLvoJZs7gq7lyKFnz7YxaIj+FwTiFw17VtqTnjnTE9FCxhUJ5MQhBEzYe/7J5A6aY3E2JDt7jz5BGFYWdUlMQFjeOK4FXrMi318YThAmg1uI+QdhO78HmQ8bg0JPwjjm42QdLG3uy+ukoK6sKUKhOryxBCwtLuD0IaGn5plHuWo2Yymn8ATUJU4S7cEPQfuyXM5qhavsFHxePkutnqclRTa7NJWagzHIIBfbKowxCoaxxfdgzWGIG1kp1Dbs5KbzYcCMixKVV8Qlqmq7+c1qV+5a/PtpX8eunj46o+UXlqWIxbrzK/HNut0tmcDWNV0DF6cmmK+e01njR5CTwZ4KO/iiHPFGXCdyurE3wm3b50toBZSSHkvBX6pRzCgGbNISWqVWSjootYU1+u+LCEZ5H5k9r/EKvYOcV5sJTeCqTwNcgWKZ5BmOepvZf3vkD4hPEG5LLlRRrI1GF5/Ed+YhJjxkyiCEb4IDWql//NiI9EKgP+QtINNzYNHqvc3/wNaIi+M8IqHw+KKa0Yn/kGg4LdT38uTUu69GBunjBOtXVqPvY8mH4678+ZA+6rbWl+/dQkKMkugwVShgJgG12+4ZTIWhEt2DEosIGSuLBPrj2o+8Aj0YFvCkC4dfRL3NqOyAwhGO/+Dmc7GeexLETTH+yzTevA870S9RaXUJMh7n2GjVu6ERsQBKTwmptdhKzQM+XFsWDfIXRWw4AIfb9Rt/EoTRRq577txYPEXfgs5Lp32Mvs7mVzmgnDb6ZltRpnVxucEx8Y+XKLCzJgFsvIuPaiJiB4zY84nG++fDr9zT/Fl7ZcaihHlwoWnAGLdAZf46Vi8LhxKnO8uKogo6gZsGNcGfGgWKphRo8tfBp6JRrlq9OJWvqjF7u/sqR+C4e7S+Gc2Fms25IP5k9zc01fA1YFyenvAMrbLI6O+/0zbt+gj+uIcxQQruKXFnt++pQRGW+vtLMo/blcZzL63x5eSYAQHL1sfWBgzy1Wl/Wsr0e0sWy8Ja1BKxgWf2LK0UWUl0Ntp8uRtB8EeyiLl9aYveH/csmMze+bDdOcJptEMHacDY0g+VyAP1d9yHDiX5fZHN/G76QKy1syiMr1ZuKVqt/PZbw/CXxC8FczkdAYXFp8pBcO1yQAguBmugxD5NXKZSRuJkr684xVhv5mmcO3GEBevap085eU9N+UR92k9IzX5yy+r+Q5TanJ/Y/FoxvFENbunJQ/ShtYXJKnkzZ9yzbFmHThO9LJlEdH9rWidj8R5vqHMwR6POJVNsI9PqUad52VOPadbnsfpI/Egdvgf+8TBozM+lR0sqPtQCJbKJwgqf9rMQVtah6AqpfNcG+cByj/4iLK+GKlagPS6C2MKtH24vCAkQ8vsZLnjBJMMESE6pSeJOj9ECU2PwSYzj/ZfmI/5Py85s33nAkz5AGge/U482Ba53vo3WdUqxLO5i3mA2gtPMWz5dmpeoEDpxku3XeuuiNhP8SGpV8JSd9+cFI1vqj4Svl6G6YJ4SBhcC6kiX7PdSZBA0z2paBkqd7eyf6xtJVp6T8HuVospuzBhla6YJ+qnYInVvrvswg1sxPPoWHTMHZLJG6LyntOq/saO0oKQJaQ6dDjFT6Hcx6SJuFKnBAf96MygttG5Rg7qxJWJXBclxQjpAuGL553UTCCM8dDqjc/1/23LGxILYMuPVOEm8urES+XEVtxqoaq9t3+rK4ycHUPKmVakn4hdYWGvSMSOGtXEZbk1eopEbxicLwsCPs85Deo5AGPRxtPZpxmhnJ+GokK+uiWzxxlJSRurb3TXnrElarLHPVWHBX8RawaE2h6yaF94Jl5i7a0mkyjjel7s7Yp9JkAtg4uCs1G39UfgT0I4apWywjR64LVLz5UyUZHYl63fRu289adLnXd7GJK2VZT5FLjJTDOkqYstvQ7S9CB9U51ESgPnUPWVBXFk1TuI4r3T6tHEvxhwflKv608hAN5wWOQPLZpJ/1uhaewU10WPLBNiYYXrQygC7U5NwRu3pp4zfZsJ4t0wOp2IRgyDvfPd65X98tpecWHEMQiDMStQh8vfMsmA36U5dKEBJz4jo96TvhjPu89YTLyyTMswdEXahZK2yUTfZ9EiYoB8JD6xcAS8en8laW6KaQwqmSaOIbXG6YwBQ6JzhS/817xRBV67DAxeCHeeda+K3ZH9xOXV8uXT+WbUMiu0MyqX7Si6NI8nTIJXfxv6JnKyMpeOmnxGJpxetS7oLdhuYLPWcZ9Kfndz0M8GV5sVzBRpX54z/jy2LJ06FpuOHCBfEGvlaKYf+7Du/wf4q6BXqP1cII9CFJ1z1ZA3Lrxf6k/KvI1i7z10UFiVXX7/Ut44/p0SArjYS31203ipqI010iOfPvA2869Mq3923JLfsj8vsa+THQ5oUqMD50LlhzRON/C5taExqK2BsnHa7iGPtK2PfR6n5Id0A4jWHIAACKpsBXWjk+83JylPthP0dj/O6SBSYyLRrFPgTpPIE8JognQ4BwIYqhpr0uLY6m/8WWoCEJcX/xSP0n9wDK/0GobMiyq7DO4V2a+Peoy1AY7Jr5vlfYSM0kT76PNUcfGKKsNK0I2597JATQ5Df3ZU2M6nYc8b/p3MIZVksqTVbaGQtbZc7WbLI/g4P184BCzpDK+hmG9EHi0xfmyGql0UuE75AZZ4aDg3m943HB/EhxF9dj/gTULftj8HNOVaq+94cTNr5+NRpoNh8Jl0naGO6Wbc/EPAI0crUKWDmE45nqrWzo6I2KKoIaBEyZ+ux741uo/a1WLjSrVx/FycPLPTsdnw2stssb6uQlkkqdiJC0oiEJS9O+L7deba879tdovVO+IwZkMwuwUhDe/QAkxaamNnCRWA8tJdXN51KyDO4LOW+www3j3laWhn6Nh46DZp9N/Ce2VWk99BmOc1Ks5h6iRgobwtxLnrAiPdo7eJU8OHkR32X3UsjueK9yfGb6wPz2PDizIZxZRu/iHaq0AMzicgqjVSd1G1t3Nq+sTviYhib5sFUdEe8vGNTLu+APnmVIxRmu1JP0mEV8jdqMu9ni/Yxux2IEPiHVJ6H3UH1wPWCWrajgzQcpyNWBEtHVT2/WVw3MS2rPIZz0aAAKtop9OSMf1XaP3B+zNqy65qQBMlCCLnV4dlnpd7HEEU0yVncD3xt5bsj/nDUn+0Go/1cHxx28k6uxqHmr96RikKz+VwsE+TOy9I9JpcRCHc0acjVskDJ3IqdoCpfHWIkCwjHMKTzBjSDhsP5mpfr8xxsgIezgUmnFMeJlp9sFlHvJTrNuD2/1Adea1VTwJGPpFyqkZ2HAQk/frPmjumCHt8AFh+KRfsoGpHQ9wN35XdCxkfMulAUrKSDOu2YZn8wd9IR/+nV3+w8unv4NJsTmSeaMYQWN4kPPXnGvSmBtE3FVBZ81jiKD6g5vO6iumuDxFNt8WRMOY22kmFpmcK3ivz7q0Z5OIZED752MlzdZasXjgW6WKk+EAFPWuSD7CsJAr6EgocmQ3Lxd17xFC0XluG/KRXxypv+luV8l+xAT5hNZM6gpjWdLZVriDcyYIqEgWn27lDIVEr1r6xavmt8oOdn7Cs73OwdPV4MvVb05DSR9mUD0SL8IPjzyiOxgP+Vrwoq+v7hHBD0YA2X5CuzaJNroH5TV9udORiKuP0AXnYjIz8rnWVZgOL1FIZdvQzXCJMiDub3ZpQPCM+lNwckdoos5qxE3Q8/eJ65G0DLFcyV0cdVao/JSfqlsJu1HwClVKP5CdLkh6SolnRJlQd+papkrJtGwsdl7aYknHD4fQjQ+9sntvCAyOgx7sLU92ErSF/6wBCY1Ri9em4DhJ40DXiAbWo699FYRAOpmbiZhAlic6uQHJ3u6KI+WaRxBMVB9FcDsivXG/xBSminFce4EUahYxq8Mzoa/JmcCDVnuLx16zp+1ME7pqatOFGasfKV0rMDK269JpjQXScqEb42ASS70MLjXJGbYYRRR5EfWvrN/UIz7aDxC4G8pk1IQgmmSEagDrxIB5UidlWF4T8ps1WYm1WavOyAW9AOQmk4JlXDe4Rc6ADSEOlwHxWl5Lh7cjSk/GLb6axedDcq4fw1X9kp3vZoD9TYeHF7eyxg+SR29vZX6YhJWt9vhhhwrV7h26gutR1RnLreVNAETJxFKrmeU7WZddHdQeTl8X/9FRli3BM7cHOtsjvSPbnSHjzLgW5gm8rG1WSDJOfQaXcZAzJNbRew99dbOwDZA1AJux7nFlmByt/YZks37eFXhwfpe6ioYY0BltlmsVzV7z016TNCghaIqYpXNxA1uAGjb+owHGB+hrk80BCcwZGlufP8PxBFWMi06regEhrV1v+OVQq1QobZJJKzAc/PQF8Gl+rkaLtHRC+rKfu31g446Slx17Q1RiQkWNwrneMKKrxEUMlNAE86nnMHqob/oXv56cAjyNeeS2r4nQBfFo3l/X0YdFv7u7pWvsDmakKYOYQzBTiN0cwbB6xaN3hcit1zUr6e2n41bm5stE0DkUwxdHE2obbrpPHjRp3VMZ1j1wmdtwdWYrsNiCTE9j2e7LRTymFcc0QV3wG3gjWYRv0DVL/swX80sTr+POw7VT3N0ak0IY2wWSRDbbQggz/wfO+0PczrdVcnFf7diGsQu7wx0OgzdoDimPKmrpsBCI+eJWqpXpxH/aIdgD/0LVYXJhQZM1p7jtUi9GrNAGIv9aMMtXF5yc+bOFDwL4xBpWX0EzjMvSln/glh2gxhXoDsRuFPcZ0VS9HwoGSg9woq5m/+UxsRcQ2i8Fh5e07UQXS7UEZ8zI12nyh5es6Os2wa6HyTi3+pO8/GZdVpIirqpEBtbyd0aX1bokyLgiQyh9bLXeLifNZ0jakteUgHMeurVmgbS64ZT7O9Bmr7fbiQwFovmq6K8ObNcUlBLuJEe/oyzJmigLrAsdk5ZftTiX5ys1ha7vYycFaWpK4q6+/1+sYfZxUBcklHDbArRb/c0lIsYINQoCOUHbcuQAY7GeYzkK7c6LemCKF0gmoXNacWGDZOoLlHtDLy0ntmwGWi2+G6FGfYZLi07dIFHbOCgR10nGS6fxyWWrm7XvYu12SanXR9NCYh6Ag8zJRD8wBQ8a7sm4tWIY/SOzxmOGvrHmbOv2OtC4rv+9kxNKGTY2i1xZRpStY9PU3oOoXcHD4CrpssSuEt8gPfB5yYNrc4GPiiPkyXwFnpx/m6gYzk07uhOsIYZOi0VDim3CoqsTWx/uj3T3K+xheo6DLxW54UqyK0nr0hJ/TkK20KqSRAPpTtK1ErC4OggF/aj1BH7hcY32p1xyyS/34kJDj3azVQZMwA9yova0ihRAcc4mKdCxu06v0m0HMbj1l5mUH3wuRJeY2mL/ClfW3w0yguOX5P3qFbMGfaf8VaHbu2SlF0qwvhWPx5O397IeqRCHRw+ZwGdKmTVE4RWjnUKAmDInuuY2v2N4Y6rXibcTWZUDuwa4phB1iV/zWgGaEd5TH+01iZt/ubJ2ztonLJvUmI0G/xXj5tTkmm3XTGikP8I4OOdSZ205QGYJornm/A5dKoVX/hbWxmsptZg65sXyWsJ0IYGC2Fnd2I2XybEWuBD3Mp73dfwbfwVAhwSGggRvpXj94iDJ79RXhrPtbGHuft5DnIF7tTfsrv+U9Z9fnZq4h4xlwP4pXRmNeBiJuCBfbe2o2l8gMup/HbQ6sYQppG7+0YlV4qXfwE0Gm07X9n7ZMG8eBLHlvATRCyqSHqL8fx29YAs55UnKsr1D/SGFO342dCx5mQLkhLT6FUByvb5JRGvfdAAvSHJCBm+Dy0j90WQDKU/+i4eSJT4uGio1qKA6fHR/IHSR8pbQacF+JPZRmBJDBSWom+7lFB+X5jnoIIAInbZa2gZLNM0uJtqtF5fcPw4uXVzmhWL2/i7NL497SL4JS/EQ973m8f/bInAwPJXY00ltdFDDtXCwr7fUTF74RkvdjjP5qUbAihgf9OcEfUx088gg2fSqXIppF21avKFYrzwYmZk0XZCkAVN/d9yT/fsNQ9ubBksibXJG+XYcN0rBT4aeLWb7GgqZ2+Xd2wHWL0khGb6SAwR4FdhF7H7xxMaxZ/955HjiCHh2vydNOubq8rjxNGBm0IWJPJF+lZEZsx7G4Sqyu2xPag+/QFKC5tgS5km+HYwlfDIdnmHp5328DXH4281BXrraE5O5jbqbMPEuF8C/XkNjplDiYWw471sREkvq+KA/yQoAn/TN8LiS6uw900UJtEtwY//KgtqpYSEAk6k31M91+X1FFsTY+sna8pTVsSNkLkEIcpc1YQALavNysnlHuzTW0ddDfnXqvvrnhs9qcTCTtpdv5w8y6nWGYOk6zMUnncKt/nYRPhuI+OBF6waX5lzYce/eijCbQPASwzhFBMdctSJE7qRAgoa8g0ZyxISQWmjtMGBH6bxGqc8FASmzRIZPv4iyuctLCEa4ZHa/FnFTajFcoCgyh1wmnwSBH3RMwcQ6MHyDZw+g+oKlozqnm0rlU1bF9JSMSRfDPGIPP2+oQDFj5qSriC8ryjY+xzpLaxMrZpIa2Tu8ZX2oY6X2/ffLZnPyrrRKyvnCGvxve+Vl+LEeUr9uiJm+ltmQsbZK4W7EbbkzTx+3uNNLaVvW5OJOOTNBz1LhKx/ZDsn9RrfuH5Gun+6PsYXdlQcW0gqruumuXOXZVKFKJofsRc6JoeXJSwG4Yc8mOOWxuEG3qcQW2/tvvHhkU2KoRSLTAsRL64bPUT47y92m+9o6PChE/th/A6W9dzSDfMzdud6s+FX8dDCmdxuQyS5RwCs2CugEZZ4t8ff6CdmwT1cZAciFcdMns1jF296H02elm9Xb+JdC2DXrNbMBpwqYKpHPU2Un8TQ+NYXXO9pj8Ycjq64V8Cuj4ie3KpBmyvIx2Avy6AnanSgygKbbfMtDdxHug3xMBbTt2f3QeU+8yM35oX2YE0e4cQjqTbJaTaHlv++gS4WGN76Hp5idhflA2lsaWD767UPpbXe9n3iy+mXs9KbYpAtcGwOTuinKcheYS75+FnKp2Pxvk1W515JsmnjozaiD1xv2lYOlfvhdkPPt8SGS80Q41CgbYB7Cd5qat4fYWOjAL5dvU/EaD895bDBwBFJz62cLCTvc9F5dhE9kWt9tKtVduDG+j/b0npAMq2cvte0xZmtT+Bf8FyfGO/7k2rSylk1kBv98ItS/sFNwUYQZtzq1MqlgYUC6rCfOg/g/J9k4p8Qz5KprLV3TLSRakMctzxi60+YZoaxcEtGJqXzyhC+jKUglHXRNHT+xlpQLbHJM4ZOU0jbBtawxBXFewuLn/aW7Rp8selhZgTDBmzfjG/C+xLrL0H8A9ia108n9tugPtf8IbpIkZsWyCmSSMRX2LQSR4ydSP2zJvjbQtUwUGDTBD3BjaZzeFkW3NTodff3+IvqvEuP52OnD32DBaJx2RMZ+UN9luWPB+trY6PpfQ2pbOnj+MlcAXXQXjRT9FanAkAagltpeV1AJ/ApZJvSGAdfIhuKGjK+h4TZn4YjgVI6ZQ5Njde2ViWmTUIBuRTlPv/XRJU2Y6nQU7lxf2F/KdVOVzRjCbmffxqDQbgDB5OP+oCV4LIumotnCFipvdojo3DkZCQjIVnFKmjTjECinqG1uEiiTjeiTMZ/S1VLSeERjNyVgNDvTcz3F4ZLkvaol+uGHEjtYtT3x0y24nZvaZ6t4eKRQ9T9IcXYNeN7GT2YP+ENWAmPUYEhClM1WIpDNM/VfvbZWE9axOqhW3BoU0JOk1EbDZtDoc9Tr623+eDnFfbnPJmBHMSz9KcZ2F18pHOUXkHiwkTAkd+LnnCNNWMJ73PvaNXTWf8zYG0+NzIt/c57WVIM1i7XbUEDMZ18QBe+KvvYKHoBajbJ/y0fYr8FyP99Ac1ngq9yMhFOBVNTbXq32pC/gi8l/PkQHSg7I+Tx+9LCvW6NjFSet0l3KMpkEQhoSegkY1Mb/zETUJ9DjKHnNZUPAVH+qOBJugSQyrtihtERCIesOR/LPma0TyzE4b4kab6AJfgUx6L4cHA/GCzRIck5mXp0/rq7Jnqz2czyKLgm2N3wx7g4IoFBfusK0Zk/PDJerIGBFyQsgCacEpQahO++cgVioHPlx1XHOsX7rcSeyjxm35A6SlfUrpgYO0Y7yFDPJcB/dFkOrBpNXjs24zxdZrTVwQAywXnoED9PgXCEXnX/0QZ91fYQS3VUDkugdtQTnGUn0pEGA4E1NQcz1g/jY4Q/ehy3Y+M2w3IFI2oaHUWrPnqVKyGHRI/ePiQhY62gCMM5YkOtKJgNcfCgd+/Mk558I12uYM/pRN8gV4Kh8iSdjF0JxHuTSlaVTkltE3gkOLyk9zoUv/LL5pX1985+tq+g8UsNLqeYzTPQJXKId71Eey5lFpQYtm3chK9Oe8wdEGuWHdJc7jZEXZT2nIJBu80HEKJgD/6GBaTY5kptzhZcmoyG90sXq9tbj2vW8AvzrjW4PtfLdcQHcIkBbVJ7nPvEMArqVLpK9zvY9sSxZZyMIMSdKnrwMUkkeGLF3YKh3cNwQzqWRND4fvUFNVoPcl4v9iUbgDIM76wzJAbu4Ev0sQh0gSHMJ2KdM8JFQQTEeKGlTyCYHm6/KMYVe74+1X9w/8eRBI/cm/OD7S4go953QiJAmliQp/CPd9IcAmVU4+QcqLPvyXo8IsTdk6nBvk3Xx9Qg9di5S0tMeEJ7fIZPeLP95slr+bJTtY0V1HZ/qQSDoBX13dEnExjTyOOcC+g3PPn2TKiFCrvE7jITVesV+tgRnpz9fEWO6H8ykKdTrirzUfDHs45akxcgbrmfyMXWoThqS0i47oeX78FZRncBMUuNx66moC0GTqRtwDc0xRQfrXYXUgN4x4LhwgqyavUqv66fOGK001D9xpaiDpJohV3hW8AeiyNWDKHvPYTAFG+At6KIglTSBn5tcXMe0nq05X6ghn1FSh9wjb80u8PZLw1p0Rs1iqm0U1hzK2K5rJJGdeHvTvb4PDIu6ak6ayFssy8faV2VQ6g0MRg2Np9Tk62zlyf0xOPSfW/q8BKwI5is+PKvXutjMIBQ4BwKA1FiaxgNqJ1nJkdmvj6ff5JqGcBWTYrFM/7KiWLY6nlWDpb+MsciaCnFB0EYU5L9ZhTOGuxHwqt2DC8aD6oeZQ0OyNDy+b3oPcDp8E4OszgtKwng4tABSMWpjr9I14LVttSjuBj/Geg8ZJyMaAsiUm8l1jlVTcvHezI38Xrk+7qFoJhCFfydDpAHPMBduAaKyKi7M68/ZEG3gg8ni1uFTvzGYShiU96GlKytrXkKw+3bQTO2h3WfyOqspSSQ4TW9RulbC5tNd+mNzDo5vOLpIV0zpXhJ4mJXtcALiONOYRTcK9bYbPiRmMb/Vzw3a9op6dTcQy5p5DQ8sQKmDR6DMjduTNrvQbN9/IQtcVsP5Cs4EmlPYihgoja5n4V4EN7knYknSORjVnMBMamz0RvxtJWh8jctnCuOjn2TALhm5TsD13+Vkkt2niB2SwIoMCfs0yi2Vm4OKnlqkNtp3A/q0LnulpjldjM0RKo1kPz/RRdVDxGIJ0PtGwtd9Pt1QLfO62LIBW+wNyMReyxUq793TWzbQeViar67WYor0xP3Xoq+1S1twgLFb9NjQHKHnBnWNz6JWqecrKbuywLlYPkicuRZxL557jSAJp8N/qQP0tO4fEHvC8ALu57Rz62pEG1HdPterkkRsNnCmFat84T+ZOb9MufxbjdrIds/ONN0AyNDzPFWC7SkkzyGLOP34IEwb53DaHu4kqLfA8JnM0kSIaIArPbKbtfXjVuFTqhaX519Ilr0R9omnEWGCjQ/Ue2Vpa3pWrenSqnjw4tD9SLPFCbO2OjpwzEcIlAH7aLYDbKhMisqG3017OYkAisBv2udp/pwg6w1xPztZyXHUvCKttLuyIm/hX6PkKg5fND52zF+F6IbuzWG6RkTFKc+pUbJJNvSUatslOSKDwY9JU3HO5sIJ4O44RHjTKN8AUTUOmKwDSlViMNrjnsOFm8SXbkUrZo+F7zlv0onAUcAswTfjUFfCmF6pSTdtNL4UQ2EWbR/AuXgKeX6mYGUA+VPu2XSzi+xeU9ejIJEAfND1oCb2+GvnUgZF92dCCGpTTRPhjNwyieEdbRWS8yViY8I9ah06cNF885T+fCJzUWPopYxevlVaqDdK3SBmbi6QkKMSkOZSBRNVv0Zbw1cHGJonYARaguNlQ4+wYptWXYNDJtdYehuX8BAJl4Xld2N5h44TLoxHu+vJt41nz5/o6Ws+s1W3M0gKiTxWTiA6T9MOawf4mORJr5opx87cW7FF5ubqVHv21Y9b7556EtaoCzaGMO/S0gDamDluyjHheobt8yAftuqXo53vJKd/s+YGiunC3RvBLF0n54/LGUkAyxW/u4y0fTTuioxH30OIz6SwTj6HoPX7Ka5VVhfKSG8aiWw9pJpjY58Kry75UlHXpDQU4qYJMrB3T/2dhpZnUm3ZPWB9Ek1fBXT+UClLodUB3jjuPq9e4r9LORsFnalbUXzxMF+1HqdKx1C9/1W0xhkDMjKNLyApRjfqYV5Tk3FrXa4idwuiuODh4ywTHS7p9DN5B+fY1cNqHygamZ+HNwzAS30Ztho6vw5sInEC1PoJctjNErsZT5VPKB3jme02yXTnWiBDtYU5VRWSnEEkhtvfI8h30wuzgZL0eNSX2bkLECGqn0eSXpjQOOgl0Ek4phzsHSzcYUuBobllSkMQq5N6zqLLjgI20fXH0pLGzgVVVcrC9FdL0KJu7kd6IVs3EmKvo0QI+Qq6Z3IZluySoDIYCTAHViVzFu8k+MXoDRVijxS9If7H7BwbhngEeeSfiWG7afeIomUCV8vfnu4fDHfayar0Ou/BthbDNMaegpQiGcj/x7BU7evbVugPx6vCo7h7hOAj6SA3cDvP29wuOOfiMh+MS1XFDqCopYDPbgiESBOS9Nta743T0I+OiWWdb9ifVmpaF9C/HT6wZi+8EBMAi+ZidHjH6AiLIPK7pcwqjNmG0r8FT35VNMYeFYXhb1Cztj1ZzhJw0mRh/bwSCzonQzXODe6CrW3BvpKmlgLiBEMjNxhgbIdn80jrJMJe36nfkcSryt7rmNpYbGiV3FEaXd1USExBcG5E9Z3w7RBKB+W3zZrxLl5pxGXxeZ21xjFhRW8YZaLcyhpQYulDkunq9RT+jRVg+REPKHV8M9XO9i6KIL8DEY1ylDmP0o9FD2uqLijBbuY2Gi68TTCilSF7SNAeU0y2kIdiFvqnAVtyWtzDnCX4/Ta3W4qXbuRyyEAAMFQgVTUnRLHdUbvNXoTDh2kPSfC6KxpcFGPQLA4Lk9ouXoKa3faVvyaGT03UDVZOPEFHnrwhS3sQhZoMbennl7jSCTPRB263TbYXUTOyLhvVAA+S7hKR1+mAaLbu+YHeuulY4qgcgynf6lLrik9D4cakTLvtlHEEJ23bViFKimPum4Gg9/4jxYOKuYElJj+VG0wlWR8JQojbG6maDVLR+yQVOWUtPoPETcsB7JbLTPPcxNHknzQgVQK7yCo7HEJMCrahl3+byRXppC1esG0Kl2jN3Ahnx71hiq2hWTbIPnD7S9+iHSdhDvg0t6P4yNdrPGWcb1OEB4ZV+vF7XlqsB/KFa0oHYHMekx4zSfUsfF4zn1rmxScUWAAgO8DINuRKhNhNOkf3mrVs1ANpgjnVg6vVPswXPAlYH7o+ev5kcq+QZWIr4LlDz4MVJwUy2fbm69JKFx9OsIE+44EUmeuo8EJ2GuyXXaNzBFyAk/mVa8ZMcObZuh2PV4D7efcqx2yu19SfUsl7RnIJe5Mz8oqkFW/K3+vXr8TLnXpHJerNyS+Xx2QnPl8sT3B+zxj/hunDplbnwfrjhglIe9DuW5BtNrLXca6XlCK01YpDchd/9f85Ouu2dnfb7SFpJY7x1hRN0esAi5ulMyByayyWR52li5a0QjidWRcb4SgS5bFPksaFpuvXSIHm73Jch+sZLtPkS8WRG0NlBJ4GrJJI1basiZRqAP0HYcVXyIVTimOd52rcnH06qeTrbLQD72Nov5K4zz2BMX6bC/BjLk4LEUxOzZpe4UPExbDDv/jIadozR03cz+ZzLYpLX8yEGJZm6ASDJfsPgt5w8sZKtbSvkmBJyVVes6o49gWqBe0i5MdE4CRMtSTT2ipA/6d6IQTEeVd35ETAl83t40GxOtzmt1rHxqCxk2FgDpEzYgy8Nq+eIPVJIt+lbMQjXS0yGQS+lKJPbYUyu08kKqT7uxOWe8KbSJmzgfgEgV8KvlOwvY9rChAGy+Mb1Iq6fwl13LK7uO75zF0js7JOQUu0wYg8Z7rsB6SnihzhjnO6s0gc2IQCeFhA6Cieo0dLtx4pYoqCrJ/7CpJuEH5joSHwmmo12PRWG3JlV6iiw6o1GLU38t5oJbVCJKQxh2OC5RtThpwo6GnQj1B8r2BL115eBIZTeEaXe2RiSLUekUiwW7kOTfnwBkcWagRhBFPjTaxGy0DJJy0Y8o8wDaFxVJcKEW+Q2Q1o432TXK5wrBoJl7y7iEqC2+ydhHP4CbMPF/3rcPawqpueIrnKSyy7VirmBr3EEkK/bERMmdHKRLRQ5k2CYeC02oHQa6b+7DbbhFxqve7ZKugdNwxXRq98PDpxQcaGQgOcQjBCn8/p4mwvGFSTPi3SYWP6FQhTH5tp6eWU/qdzaia6dzHwNRITT0Kn7evkjEn08oOeTGO1XvbiTOziKKf69OgGMOlTiO+PstM+vDI9MhQNDfX+qovqATEfvRaCC2LeX41wUKM539b3FDT+S9sTvQgSzmUs2G3RCQjzi7xK7hW38lRUwZiX346FyjnqVfjAqorZEeJ84k5zP0Nku6HFGmage/mjFWs85667i/lXlNyiD5CJu9mX1UsHm6vluZyNKzBC/oVSPUx7evqnl5f/p21j7hngN7sjheqNCAfnMaEkwy2pwfmeMwMyZ35OyPlaFd2n4sEkRDVzW/E9WmzCNrku4VykYmzoqfoMW7sK9Xhn+8dvLvyRHl88EdkkulGlHg1PiQzoFCK/fG9A+1s/jVqbRBxK4fzRfrP0mGyyyJQ8qeKo2miT+nvxPlGCaVtpIdkr78ZANXHsutLF+ZEFP7R5vTEQGXfgQtSgm2UFvCRCF7QRjeWfhio89kw9vmPhmmsXBelh6FO+N7Tb2W9bwx+CMU97ddpJwb4/Kjd/6bOQFu9KqQGoIkfiZV48+2T+2nypqvWnk83JGc1ll2xKhFJV+9EbNBH6g2YcNvfSjzgF+jFrU1z3XeT1NoPfElQ2rKB0TZRaNrGA1XBEFuV9OUEy3pmtqpziQpDhISpATVyzj45zEFApZbQiVD4AXksycwuxyTxZ4XiMCsqNAa9/eTUvGeb0Ov4SJ0dKFWbB5QK24139/lWdV6k9QDXw7AXLq68C+I5+X+IfDB/ib5wzCGPdA5hdDxeI2LeUAL0xHWjwCNvvKou7Jncz8kFcnPPIq0QGyp9OJv8DrnukNXyXCd3+q6dv/XABrbm+YDBx68qEX4aL4mwMb5/WWYq9oeExVXEJdmS3H8bvj/VFz6DPW/qvyn2/TX5QFJBevnh4oWwmMaXIoaO/W4dJcSMWYPLVkfT4xWWc0HcwKOW9vMBq11BIOkAsscS1/YTsx+t6kJvTYdjfhd6DiHLWdqyUCHCt00Rfcq+UjMUWGNC3XERA8mS3WC6tvBNmQM7nELPfWML+o/KDmKsgkbZAEbj2Eal+k1YKsXSHP3Iy3BVTWfdu8KSwZ7XqASJrilimJ3yFXldmnXOAVKtYwOonAuDqT8OStuLRKlzSlhYLXJOooPrwL5Mhj3BEsC6SIDSHYOUFw8mf5B3nnunjGaPngnght+rGwVg8qN5xrMHe615wBOeQuZzc0TLfFTF4o54San6W1Yh7Jm6n2lblZVbG9WFhuK1+CRPspR1ENKb37U7FzD3s5qZGSYc0STG7o384Szwpt4AM9oMZr3HmjZIZb/N+ciliE1kpdz63Q0WN/kl3X+zy1E2ts6cK94NrwZJzbYNsyftl9ykJfAXiG5xi7TXqk0ZmfZ7Bl3EeOc5cjDWN72B63v/iP8r0Dgqzm4TMy4FDYj1CQBOScgEaqSwvWY12Y3KyPQ/WfEuB31DULq/AOVIdkAgez54ifmbaCEHs5rzVUqH5q/NN1sButqeX+BNUP38mExncoRfVZ5qxhc+1vBsjYlTXFVDrDcqZSO9fB73pTMbHmcafqt8TfOX5QthXa2TXz4DTqnrcFAQ44XoqPEmxDT060bVUhAMWNPe0LoPrdmyCBgNrdVZM2AUjq0tNq4mx1eRa+TIYTsQs9HXLOzeesUrfwBEVpEq+t8TnazcNdCsmjwb7KJrHOnuH37FyKCl2FvAtvFowjdfaUJKzqiAzLUhSN0TLagDh2iZOwX3P/1v1qBfKMWOauGbEBbsijnEd6yTdhG7RURjOKlSlmU8Ct+M/V1xpnmv4KWbGbCmfSKby99s3c/RDGsgbVO74QU+KP1jAs8MD4hd51JJ8oF657qh/6OVfVGv48zJx+3ulwmvF6KJ7qiy7kN+ouXUjFWJIDpEHLximKoV99aLPjUL7kDxZgCkG2e1iB7OOjqGRNNou4XxkuAkus89uFHYap6a7NX3MFqbG2p/X6V4EBkTU2gzdDyKyXCVJ0qyCaCCjIDR7y4+4I5KZn4oN8vWTscQ9EeNRklox5OeWcyt2LO12LOfjx+ov78nWDr9yOuJmh5UmqxPdpLiI2lg5aqbbxiDf7mqKzURiWSz7zUH9BzeGqji2KTU5j3SP0q2EhHa/1u0g1lPadyjlvKN0T2Nqzg4RuPhCqTsDrVwbuyo9Otc6mj66ALH7qnGJBfmbD1/cmN8qlttk61LTlwTlG2CL+Id/vhNZQbsWMLGA+4ddLZSbLNBmlLjDjWqLPpCpq/oqUqN4WqlEyKZjD1rcQMjE93p0xs0uTSK6IGl8nEwI86piZfl+37LBt1eTy13tt+ZsY+Zy4lXs5izU74Os8zTUNxb6+IovX94Z7YcxMvGfvAn+WRLvnCNIl1R3AJYhHazU7aT0sGP8HfVPKWeTIT3mr9MfOcNgcZaLenIgHQdD+fa5C193UVhgXCtGOl4FJHxSG8OcUV2dMKfKy+Ep5uoVyjreJQ3O4so6FxwtUC9QXDp29rINV63V3IC2yNBUBq8AEdIaDvjmGGKaQvfOS4aFZ2+KAM/Iv9MGzg9Q9owtEyQ/Zuoxyl3SuVNEvspLjGaEVt2V4ljw+Ir2k1w0Y/eb6gN1igK2EnvYJDonfxIySUfiTKdw++vm1StaAizFHVkhuZNa+hXU3ysRlLTd6wlMN/FwnK7Wgpg+1fs266iZ8YUq2PeW4JhL+PKMV5yk0kwDpbGMBoqAGJHy+Gi7uqVIbCAYVqr9PrLat4pdFo/OYxLIQcTXMUNdpInyMMzHDYo0I1JfrvGHvWCGPd2AAa5vaP5/8AGSjvaHC9g0V1Us0MVTH7C+sCqmadqXxLgfXOJGTh3SMVnqhQBd4x0v6hvfK4KX75iUd3tLEGLTouok26+597wrx2F9bIBjqyp7rW6bpmC4RcWeDb2X+hsdryvaUn4gf4KEwEvNXM6NGdfSV+q42VV354NfVBTtAmhRex9iQ5Y3vHMwEAUUwsgzJ9DYm/jYKCmO8TQ/z7sdVJsrj2wEw1vxeIpak+6ngDvKRd7UnOeRv+aVzVSyKHvSk7rvOf5a7raxg43P9MprWKx5YDrOUkzl9EObRKGe0vvaJSXj8HdwmxRGQE/+T6CQsDahANa/rpNwD/xo2LYspWpMpYMxZp646xw1dmbUPS8tgC+4kbKuKT8DkEfPKL7A0NMDArOWHJ00UrVki386EhWzAT94fQI0Q2Wd2xcharTjf15IdfNUjDNHpx3kLcnfpC9c1vVaiBBeu1uGH/b72LIHSl2GD3KCla1/DAEUBwTdkRB/N0fqGFBGKTDJ9A2zz2dJZrGmZuIYJZfLk6hJ3vI8tbyL0Zbkx5P1tEkjlO5sOU+kimV642cnKgTMIuw1+PSEG4itn0yDgTeTEP7QsEWS/1FfPOyK+kIiszB++AE9fg6k2ag+lbE474ka73Ho8pBCK6B43OmtA7gKfWlACd3irc2bMmu6iT1toifqQQClqaTmNxBgS7H27zqWeQebik9UliE1fLyi7LpFG5HVh7bXSDrDQWltbLRBrX2JVNG7AI5ItdyJcjjmikptt2XbwzG9+nYFuT3+itAw4GMNfXtBftd+e43AnJKQHO9YU/6cRLzRnky4imO0yd6VawWH6Q/4vEeA4XEwnjncuUks9GY3dFuCmO55uXil8EXtEBDOgDX6HKTXJtRBzxF+FlhVY3kVzbwuFLbxGNZ7sodg3FZQYNIV+X4a0UYVw+5q50bz3II9IqfCjnHE1xhvPqrCmeeYYrqzkW1Th5nT3esu79cvqsz/BMVFFnmRoXMK5c0L+204sWyJGatPtsM+LcCpUFiTh1vb+pfJ4MyjdoCBUucde1eFdMlPxUYLkE6O9ntf5b4M88qLwIbGqoeS2zkk5t55ncRCS/v6XnIwJl0+68TTBh6cRodp4IEZr7IanpNa7l8UhIRCxqvEin0ytEj2j4RH3kGbjYGo6j8n2uyW7ftPoxGUcyzPsEAa4tjDTyaWxWA8M03N1NHV7yrLtedNmQFdI9pDDPKJZ7zvFctKXioGKg9rjmKUQLvDA9kcslxEVCvFQ+DxK2KKpZLb/C/NDGIitxLXWZiMiwGNZh+QXwATSAXiEw0VWPwdNUavQqZeMgz2H+dwJV+6eWB7PDv2zTpCIgyxZvfn9eCQVTS5rUGwxAotVH9QhnW8pJr9JJRpAM3tm5Jbbc4FPOFA4lQyrHBWua33wDC32oUWPPYDoemrbp1n0oD5pbaKRdvVk9u/Jk2rQv+pAuoZRnPOzxEZMgbrr0X6qBpEglUywm4DeOA84ojWYfeH3/lONW3jrqZMEXNNFZxNx2wRRJUpn2lONi8uRcmRoOYfXFVtXzKmSjZtb9ZEalUaUfoIzsM0IJUtF/MuxwuPKff952V2KJg24EI9k1cnZB5lpR9w+ugEfWyFrRQznJX4WPR5ovHNGjARXANldKZb3WfvCvdUbl4zs3xdCZop69yeZnDgad50fbEOTl+QtuKfTWEW8W/miEZ8FwV0UrpIgHpzTd+iQYKfxdz2LI0/WloxFdb/6btyVZknBRx1xGFlUJAj4+H7b3r7sDhUAy3EoaJjMSEtr5RMFQc7TrNt8xkj43H7FLgP1OAaemejLdSzXOm+eBHGMMrkekvJvAluXCItkQ7mZGkIK3J+7s5z3RHd2kWAMupBXZ+7dCJgfZJwA/N0+qb1NqesgPeZdqY59mfmrU6UapuD25s2oh4nn6blreqxRZ3AKA8VEkFs871Llljrfy0ipdsIeutlChSK+X6RDmF88X0tOWK3xAaeFI4uNmrf6pfLRyonpvO8NbD2K5bk9TkM7hAIeoW/mHzkW6fuM2s+XTKs78dayYACkXqXCd108NUS7VVUoFrLEBuDwa/UYXd8r9qrhIQTQ62qxPiXBBXcQFGJ3Jdw7o0B5fKbneBZvGOs+0mK6Wd+Wa1Jd3nd7hlQE2qETSqN2CwbctGtk2NZQyFmq4NhQr5c0GcSdn8uMI/vBx9Bpts/viT7uxOS/NpfKxTl9yX3+G0jVZk75S8ok1GzJafQzVcY5UB0yL6Og8gUlRT7ODWtVMCIE/8ps7D45mPjrswRp0Gwb4+5kCK+YD3mamKbK8PFyqmzpyP66i1brI9n4sJ+x/Ahz68+g0vqxkNn4LY8y6/pJxSHk4j3V9818gt1KBeyTsLKKx7e3z5vRxilIuI+A0ldp3Qhgu9OqlQ186oVFAsJnerurHVpwhg5sEr/1deFQ8QA2gclJcyhVQfZXhXy1wfa0o9EHM25GrgM8+5w3Jr6N283Pizhnqle/xPHAHYLL2ulapqK6ZaCq1nDWL+bwGDxWv0q3V/r5SC5aDQ1FBIGOleMcspRCAz21UBhZ4DZvB23kTks2XG7gNIxjdbGwgl4sbOMpO3lzw5qECgSbNhERbjp9+iOkD6gpIkn81vPhFWaqKcPkGfLYZv9pddRg7cOXIdC+xOhi/Vom2iRQIckUkQU8EK6O8sJw5DEN1PDTwn9zYPHgDJk1jE1aKWUHu8zdgz9kCDEvR73+Dmfr2G1DMj7Xhv6V6zH81jWnLh2U5I1egF2BKFxuK+5VYIUJzwMjPj5frwnxtyf7qFXIME3eCZ4Sr2JQvqclsq3hy3MB6myY+LTb7LsH5XZLbe+w1ocFsBz3kLku7x9qY/XkYxs5NJbx686FvpvCFF7yCfLSYqg67guWRwyvaYdZiNV4WlgD5+MyAYBRjXmxYdukyWs2jG9UYP2V4ntpDixOlRxiuTQcNuTeT3kIBRv/zsfHQtuLc8dDyv9FAC/U1J3Sr7fxcbWaFjX5tu+eaHaUu/PSpWFgtioo5OyMiLuoZVEztBO8hWUhW5GC3x8L6GylF6XrgSCoWnxtUtAvuFgXj823nExoXlNHhFWwkN0AotafYiY2hF+/9W55fHvWW/SnVn19PD1nkK0/8vKaem81HDmUEkfLpjBza6fsAPH4HVjgdMNCcDjTawJ/EfhhCo26BY+mPkv0VSuRsCRPXckKd5PADZMfwpFU63DbcX8A0g2rEtYwpJaok7/e+/EGhwxPjD2wqs2NQWVkdgcpIwYd2iTT+g/E4J5vaABWJ0FMxVAb5OEN1FVBnJ+jdpdO3F/Cw7plOQ1PPMOQaxC8uhOImnBaC5L1NMBzEvK3NKv73vWdeWHKxDC+d9JZUsFOEwaf0Qve2L2V3JiTITu0sVN45WZE6gqhJn5So6/B2cN/LnSdIRWfhzanwo/LDMbqHpeDaJGLj9J4VEi0Ohnz3oXAqeHLOBQUMCGPMJCurK8XGSCXw1ACTvgYA5Frp13AkCG5/JpJKdIWYUv8xGQ40jUJjSPz3whgLw2EK6fvwET1REjGEu0p1TzaBv7EHGl/MXRgHbsvWO0CMIUJQ4dv3nEbm70wuqtSy2B19jMzvD6zWfd3EA4bhbr7S+ZaAyvRY4UvWiu2tqlYhpiJoqp9RRlZ69mjhrS+GS/evYILPOFFg78QsUD9NvL71aenSACUhmftucajKTsnMftLvIs5huLLd4aD390UPcYt6V3zBCKwwlaQXenbwDx0ltehV6nKZ3OdN0cw5+KJ8oA2W5/GGTSsT2oRM2R2TBHSQDaKcuxdvht6gX6v0vQLWQyB4Gmf5qbJiJCc4YKyG1szJGz2dy8Rp/v7CJUEQ9r54Z7qoiHTxpxHHM++t/1n1kcVLAURYXlSuxESlm4IbsY9ukzMvnMraMatK5VqrEGDFxBS2oIolCTORzeI4lTv/uo78CgSr+udJW+0qfpJcy8knoVF7uHrZe/m9N7oHFCEEEtjM/XE5nIqRIzF7UQYEIgCwCL2Bmo71AAMZzG++bGn+UYvnnVPbibtI3pMSMS29hqbc0CrDu0/uw1t85td/k8kTeMVGcFk5oKupWQ+E1ciz/4ObEDSYZRRX06bf3L53Py7vQt7fV0xMLBz0+9HXV80u/+ZHzwn7HBpGvlyWYqpAlHtO7fblwQ720G6+OBsjd1cBjCxfqiv1pZpXEBP+WKUQCN+VFSQbsHOYayjQOhVa9prX27vpt2P87Ro4AyUr3Imw2/vzVkKfprUMbev86xonMYMph2jBVAnuIXSqxxGKrGLvbVm4lwpKo/6ojLpoXvTxiwXAkDoAagV5IdJTgZ6fk4ScVjIBwYswXbYgiYxZnCuoVXFsBE6RTDc3VZM4DHzXcVM+lQsGh5y1uhZulM3jnUimH1wQwL33BInDLs1Q61305wExfbiuZXpvEi2nCN6vwEKVcRuaFef1TepmrtYeuiU1UaZeLfBU0Y/ZfqvNoxqgyPF4IYwdcPeNl1vhlkExiiYkgDQCNb3kvHxT02uj31FhA+p78gDDgsHNn/tlI2sxVV1KmLDYvH8RCY76FwXOom/Vzb836bKwOtgvTGmupC5mHqeHWRPTzFxllA+AIGqDqYoO94OslINwtfwDqX9cOY0GyBG8eEdzFZnVigPvgyIdQBX+x0QJwgJi0LZzZBU7xV137MrwVa7/45kyHPZ7ITh07g/8rCjhItZrt8WwCuSTeONufd8yXZfcD65GEcSf6ImQRTPPTDAHUfyjRUTrUFyoFcDqguaCAI/+UPvtFEWDJ9KuFpw7az1nB8OgIj1Gc49NBeo/uBnIhph+XdqhqWgt4i9Uv6XknE+V45oOxvajLeh/SIgM1IhbCEK8iQ05jmcP2R1KOt2kjQjICzr9SSe44em9VFO3W7fwaDge5nNMnZkciNvsZhg9fbh+VtxJ6dpAu1VO8TgalXumruGcQo/6Fv/F+7BAETTVUr2ONx47RgOp/PnaBhfcOH2eR9AM2EO0sBkK/09H0Hi4f9N4bM5InLum8eWQS3QtkxKEIsKqB4r0rTZQ1n+RtgL8OEK06xG/8ujtlvE4CH9rNYhRuX4jwwARZ6QfdddUUJ6RAweR0iwHO88vJaa+pqCYvePPmfvwGXbq6naWJoJWxSP1M72H3neKaCLtpivCr0ZvHVA0N75h6r+TqHzJ2LP2ghffTAh23pfXaq6rN9KOlTxm8uN+4cyMI/ak8jA6DmblDPKZjFc47H0ABTEAYx16vGqLO8slSiBK33FX5ovIl3fZ3BHGKPXLFOzgwf5gaVfo1CdpcD2Gp3+oKtk9AGHxgFmp9cZUImuYdTflUHytwNWRkZuDLRcIxbiMDYeBwG5861XOfH0Q3v2rvS3Zu3T4ymZV2TtSjAmR0rvCC2Hpw4aG0vxIC6+V40HpXkx3BRvkKH95lBXOk8jNK2amIjW+2UDDrilVcfmr1VUdiCNjOmiRDEGEVnPl0UZp3LT6iDVXAWATmmnfpmAumXo1tdu+Ze19V1tldnf9aVtQ+Dvl+yzMn8ecvJ+2Rb3SBGFz+ye/gxi4OXdzwyro3sJb0XSDeCEyuR31rvDEoURkynccqh5SqXKUL5zlytyrtdBzvqFDkTzGI/81Brg2yIHcEasx2C8Dr/iE0LoddG/bWsNTpZYkVgH7ICJrJgyF6uno7LSrVXXJu/LCKE1OkNhGv2FCn1CwIWgK18L+1YFmBB7x55PLeHdHNtWaNADQSPhO7zzZYFmUgieUSYW+H9kNeFZfabPTkeFy4uF8Liu0l93c3UeW7TS/3O6QrPjH2ciIOwK/YV1j03TvBNXDoGTZbInFiEv10TCM0DSeznFIbXUDYTA8IPbPPX7do9lx3Yp0QmcDsZI42NeJouL/DG4sWpEMEPrtExssLxnF/vsgzPV1V/I8eyrx2TT/zbNyfwAmbBDZFWBKS7PBnU57SlvIYGjONZj+GfWB0wz/fSk+LpPsVVtD2VxUzQ6XaMFvxnRo7teK0/v0AY2XUcOOVAZ9OADP75PIX8yepDLIJyv/sU6ZZIHUAFuWxkfj58loSJ+OtApyr60dZ51UCYmrpv+JjWlvOHVVcmWRW8kJ0gZEZRbI3XlLXO4sX9MYwVPoJ0Bn+xRk2d6nxlZxe73pzK2kORFxRJp2UigSmDSPaNlERt6z03KJox1fFPx9fA64GIoXosP5MQQ0BmpIHspFHZPt49A6rovyJ/+Dfm/Mkjd9/XEV33uQZj++KjjB+Ps90Xi2XPNQGxIzZQ7CcfkIk8BNMfpI0PALw9273Dy+meVz9uxDoTZ6hTj4rOqLRh9+Kw/qgYMPwd9myx9cCtmvxQo//Hya6mCwi8Vlo3YTZoo3gB+GT4BkY3kKfKw/qcqQ8epucxE4b52n7eWWP0moAta88GEGDfSuCe6/zwI5JbFGtE5Kdr/Rn1Ou2RMfk2bHpCWjndWFtmkW3ApUtuQTty4W6ZLPBJrPoJJ+T4U3EJeNLHuUbOzHpKdIW2MQxxW3EBrRTfMQ5KjnQ/63E4UK2MzlwoPsgeWpHrtYAcJff9Iv/7vKtufQbMjA0gldqT3KoNFR9X9UjLOIw7FmMbffv+cQ+8Yum780NJh9Iq2DqEsgnalmWPGSkifc6WUabReOwVkqDw/GTGUjyaTY8O7i6ViKhIgBaIpmze89ZRu8Tf9d4k6n6Vb74RPQzHMvKHLCSsL7S5s5s339x+3070anIv79B8IgsXzdbwr+Q57aCJC6A9PvTzWJZS4QJMGTLawLf2gTXPSPTT5X8H/7zfUmQU1GMcgUC3oXzjInBfq3fsXpINNuMQ0SmtyERAfQRoK+fUwIUOHzwGk9etGIye6VL2TJEuVGTfA23XeHeOCzh7t79i9PpjH03LixOEdv2uNEbdsZWAkAwZGns4k+r7fiL1WyZAes5BBTa+MjHzTSTNcRrGuiTuHfqfDoP8KiQVQrrzfHAy9oSIJ8OFixBLQdia7Sx2TxUe5tnXIwUCjyAWwi7JnD4v3v/6vgrob597t+eicMuFdplZcgPdmCLFeude7w5x7w4V1d9AjKjSD7TpaD0smAEkXM/I2rOYbZO6kQThjjxlfYWofNLmi2968X/Hvh26VKvxKk4EplNig5SVg+7AUB6RlYYCSWOiL9TKuM3lUKJEHvMmcRuWSGv9awveuLQ37tiLSLjKnPUTRUMIZU/I/9d7cPOFnycEKpaL/Tx/dyW2HJUh5FuNO+jWD6nA0IAI5lwKngJS+Cvm4PYtB91TGkJPvyiSDS3dh33jomvf36NEUUUdVrbEvpEiZa8pMcdbJ0y0kZCI4FXMeRbhdLm0rDa3O0oyoeFnNF1k0wkY3QWGiadQdiDeSWxucXXVUqtccOf5jdxDDfiX+iMLKA5FDd7gpHgSXPr0y+rsm658zopAalkPoS92CJDa3agoHo08mKnwZ1F0H6LJ+qFva8U3AOhCOo5VrQN0byFKSJsc0lBdvT0pZazRj/dmKpCrLJ848tiX2qEe+5AKJssCTnayoA1A2d3QiUuL0PH+9LR228EYwTUlilVKPjpTRwcOSXsFFBLw+Jsjo8xt2kiZMCfJL/XXG0nX3eZVYR0qP7Lb1yhsZQIZfpbMZP6Dj/bJpBlPbQqPVfDANMGiq97NJT2aqkXP9N6CEIE9uABA3fBL3j+YAmKUpjnDaDAtP/toSAvx8nTo4NVouVQg5bdCTPmwQ5TkXeHa/AUJFC/TTJ7sa5w1E/IyQ+liUbtMO3sJLYu3yxxJ+7qnRfDpZYRMMo6MdsM5tc2e6wzVbmcQrC8ZGYrPqNe+YmX21GKHs5/zQnMHRvwifXoyhhOaICMSeXTokTL2xyVMtFyZTgiyJhnxy0BySi2NHL4vpcWTvpGHAjJPtL4fy+K/syO25jta4JuQVOVavjrAgxsPmX0BQxE9W1Ic0a3v6BAgi9gK/3fSmWNm0Us0prYq0ehM3oSBRvM8LKLWMHsiSo+j5L3fRBvQw2EzHIGJW13XcEhymmk1hCJmuFMX5UdBGSEscyUA9Z2ykZRzdR9ytBdGSutjy+NkEruuvdciYFM0Q03YWopVu6xRWkCeCBXtO5hXNe4bLeUqkGwnNsZLmsOer6a2ZnFGAiJlVh8IvCuSv0Mm7VnFKWyQtUbj5B9tlg3RW/Upfn4F0f9zaJeuYb2oxkECAxr0FfiOSIVxjBVbtfsAwJ/LarhhGt3h+9vn9KDYf+UeebYq6Bv4110xEGmhF1W014Wsg0pkpug1yloeIruB1QEaYVSbMSYaUKySQylw2vuwGY24TGKruzp3/LCw+/k8f4EFPYLmIba+owBNCqgkfYBPBqAQSX/D/FXFGKnLF3YqCNiCNJ7uqYoj3tDLNz0zUEZTA1+vZIGFo21OC4UFkvH4s8mn0141tzu0Y4Q3mu2rMhXtDwIaKB154OUQonorr1jADe/tdgpSFuasuVqORKK4KUM8GZCEUwfcdZbtt1xhx0pLUnXeMxyYga+MC28vGOVlSpCBEQnqDo9sNsJX+EkGul8Hbq2O/24pMGRQAnGSb+Ub0SP1eLLQH1e/BC0lwRWc6vJ6MRtC2lS+SlTU1KcdySz9huFjuk2X/Z+V85LkpYn83msqcTDoELiXjVe5lyRJefwXeY5pj4CM3Hfh9YwJp3uOY452diM9+1bLGX30fDriwJQJbVC3HlsDGyuBR+WodQiYQqJAcjtDqiRaqz7dgxqFqpkbgbmLGXK6JyK2csT1DsYlHTRhPpKkgSLRgcBPzHso/vGttKD2KPx/kDx8Dro4W3rWv4QaK7HWLyvm7GdBsxYjAi9gd7WoZLND+WS91DV0xqDI2IMBWstZbLNG6fVGwfpOZV4z2LjhKJZevaQgset868Hp4TnB7NJbRegVq+Fs90NABL0BfSNkdrxbKMuQmWytCg4L0ztp2Vopt7HHa7xroz5gIZ0X5Ogd4ScanxaTPfqfz9ArKwbGEk9apPyqMPqr4ANb4Jiu0TZ3T5AD8Mrum2AwNSBg8Xj3cqyyldwzTUfCoTPe2c1VTLekYrkFcFcGaoziT4KZOApuk7gkppJ+JAV2MqFdSaX+3YCAlo3wa0rx4tuAquw7uJZA2sNrDQ424o0HO33OtouU+vw+LefiZhXc1pI3ce2Gerjrm4/yECnX4ERzxUN61jaWMOmJ7VfjFy3i+bR5dbUe1CjicKKK7xs0FMJncREbtsPSyPkrbPXvelwE7xshe67g31WQTxr5dxzIQ3dM/73jGKZQYWgFUmu8+oXDPq7sP65xhq4SyVxIYxK8uMI2y451UkrSkTjfQTQIKVVhUktk+tbn/5uu8nyuT+5dB01ocfMin8Xt1onWCxMNjh3OWM0uP9+Gc2yLTs9XtVPx/Ega7/aJBpv7uu9vycAM5i4K+LDA7r20RBApuqsiX4uuKEVFiqJYIcqUe05d/77g6r5JG0AEG+XtUNU0eEMbNf3ZJN0YISeec1WGn6WoG6PTNHALFN9fpQvxCGE9KST0G6udjcipyq3aU1C3obq3LZkqE6PIgx+4lXOnY5lzAGG3sZ2mnwMi0QEhbsClKknNDv/CLa9vX6OmVybPEnXheWDQh40NhlF3m/oXOtfBbppSegpmPLXJHNIGgPcs+y8Hbllv0GE2YRx+VDCRGdZpwpZLdQleI3PWgIXK54xDtRFKQjcP4QxwYA66OV/sKay8nP5R9aDjTLorPnSsZ08TNqdHhA4FNLzjlyJQU5cS+WlMuQXZO/gKknOzeS/u3zRDsix54jp0hYZ4QMYKTkPQth9Vzz5/04GmtGQ5gw4XzR2TrrjAmZeCrGygC8KpTEdTZ8R75Ou641Z3ftwlw5B/KRLkG87nLcIvN573vwoDao3ieuD82tyZG9hSpVyERhJA/iV4oBEpju84WKCxV/SqXUiEIbQUMg2IYsKnFQpEmkWvSVsG4T7A2GYSpe2adtt9NI9uS+WFIkFqDXCt5R+wrFqWWzYhyUz+R2sf9Tzb4qKjsmfys9A3lc1XhQ191sNwT5Tw/dKvV/w50iE57Qqee5/NSmnAaZudMDWiFQGjcktFAEKX6+PXpn235KW3r60NMcZx3gOY+NUzxTYUhuCXWvLnua2wKWjbggpymP957YZnIN7luTvPw6EgIFMI9dxFCqhp+064HLqHByLAjxSlY+B1CWkZOdmJcMmJay5X1VavQBEE6KsfzXIMdWGtGGGt1Po8c6VIxZMZTF/x0csEVYMnv2WJ60U19NYYgCKvw1ixGMldZnPNeaxIsV4tNCZqCXIYkwZPIxrRujG5NcBIqpCrdI/2v6Lp9rEg8TSneyzmzrDOEJ9fIwUIT7tYE16pk1PyK4HrjqVF1bieXNfc8Y18OaZEZF6tb3el+woge+t2ksBP0x5Ar6bGU+nXrFOENHsMi5g7ezKYHUElkVpfpeTL/bgE39QEK1/qPwtu19W6JUx3cG5PoAtNBzAjknHLQTDFy40KgwK2gvI5j9kxKVKCiHOJQpe1YVojCDFKU8vyC7K929rXGUiwEdZT2/j8CGO+c7XHuOlmyFKxvW6dTroTCGepiDdwSnkfHDGTJiWgBdQgh8m5CDloSQTltJj2P0Hnkirv4bVdq38SQFYZnyNymOCrfwmABZ+FsoeuSeQHfxf53Ae/R9dqJYKSv/vCBoLSBhQP/5qs+LqsTYdqyEWKQ0bQnzcVSYS5QNxUxhX0+/MOyZPIYiCUTl6yQXPXjQiApmh6ydeCUisCEAZQsiIWeqXmpgA3uK5SoytrJ7cptZRJUvrbS47uKV6p9zqP8dxB+fv32vIO31nKfnDteB+ZAkTnpuuoGnbJT8ST3ttOKKwFMSZKCsmHifFLzqZ47YvwrTV18mbQ5UpAUdqOVza3lEEsxe3lczPjgDBWnKWQNUJ5Hu/JcSEkb0PB4RAy4+FdJRD/w3ban/J34H2x/Lg8QFE/Q3ssUNNv9b6Zi4qA6gq0QTEkaF8eKzV4zfq818neGbTPMfeOgoROMPV+YdWyd26zYC7WiO+tZEwPEssrN2cb9HokriWFDeSd6/gAoqtERTxQmH/UVV1l/dUDB2gJPMHpnBO/I7OEIIGIbdOZrMVrPDpFgBWICn0Yk+EpWHWEmBGAXXkRV7RA1xwa568C9dOD+KjklSPcbhw3sYg+SxQ9MXhSnpGna/NqSWXqiZWDbJHfOmDBbLfmhSfhWcKyMxFunt6fdGAT5VVvoCGJf/TEPeVk/wZUt88nOmM1J23ggW6n2joydQtH72bjx6vue89DFh+JUh65gADmSBHkoM9iVdID78P9UzX0NRTTEQYbyL9qGiQPohOs4bp1KKejbxnVxpTx13lkCi1NEWGS+FH0OugsxziEC9huTVPUGxs++JVlTj9+enfbVqxBtPa+eetpAtxy0UCgblOvnuLj8uEb/k1cweELfvLqr6oCJ7o/VhcyaNgTwosQrLNev1CRMipKg7HLGiR+awTokca/7pEWL29b8Z+4RFTgBstYTntkemcs2IKK8cn9uaSCHFPpE1VLN/bIBdlwlHJcqG+u5OAnMrav2a4IIBIRCak+3hvX+c3kgimtpP4b1l0FWDDXwPJv3ErvUjwPvYgSY5ozfWJ0XayB8q32LvpuXr5rMKJuA4w3cXL1Hf4+vPcNEcXlEa7FJAk2cf05PFV2ap0QvMHHwctKnnVLXEE0kSv9vKeTO61euK4ezdI0qEGAZKzHtFBQXpB9ti8ZDU+eyHHhP43xIquI8WshHLxDlXDQC7cywqYWbL/1oM32vCBeNs90nIRaIrhsW+E6TIdhrzdgGUCwYqiYky6KOb9gpaKDibuNj68wcZLPpyWgNf1bSr369gcYpm5EO1BRjaIbtHbWc0T0iZ1iWgsJFDqWS3/0bJGwOQaAs0Zza6a/a7wfma+bNdIU8+2a6R5wZHseYuucxEAQeYIyQQMDvXn++S3HVnGFxokH+6xl+DQWQiGc0B2RWO+X2znWDh2O//dwkrajHfGFR6AX/3y/kbCML7jpqqzcDM456TFCwciO568a+s/QKNnw4Lum2YbZX0axce7yjC7yNAFjFaLAMlO6rNjuvrsoJ+Z2U/uHaEYBEOK/OoJYUxdvvAd4/utxdaXvr/hoYgNyHeiXH8cEnqyGIYBHs+epETle0qAHBws2vSDDL+ICKe7Rote0+6n8uE+t3G74kST2VVCaqdgtLwMZQ3x0E+Gvq5kUdCFREyH57o7y+wnBHoiNSpKZDmjiCln3Bu0DIiaA6ii9+uIktVfFTRUjcz7dfKv9NWDv43N9iLYaBjEBcmDzorPpsNeT92pdu/HOdh8pfEADIgY0tOOtaRgId9v7Pzc97gZKOgLWJlcEjeTx6cofYo5+Mh1fWFh53agpIq1moC/ZciORL9G9NsY5jb56iRItwwI+ePt1wFd2OR1DQOFUEFq9wOUnfpiq6jIULZk6BubsMMjYrlzRriLEkpRemFu2qVfkAoUE27LhqTJS1MaXihcYHU16zWBzCiHCoe9C10vhRaKQzKbfwzUnTlS2vyh9FSsR8KV51YmIhDh8EWNHUeokT1P8dyDaMstX8kwW7KEO99lWIKYe4g9wedYGr1PjpxqjMnUW966D/75FERBbzBhoiqKVlC5mPzvDdAIwR0ZH9zHMIa/hIvlljg15cjfsK9yyyNA8HM/l9Q1au2W6y6d3C6UvZNJ7h3kEViKF1uDCJJx0oZOGJLvsmsfryqv2RRvdqNedy4i8b8US7Pj1CB2NagN7BTDLTcm1qyvcZd8BOJ5J2Ablo3MUtCsJqbsPb8ykJsw+i3V0huC+D51qyCQgD+SFaHgzGThb+dLDzTrf9KczZ338gHpLlKK0pLvmgSrvEAZ1yPtDVmpI1AfH8CsEBI9cVsmsMZUZdSkCmZabHfVhl2iDhqRTz9TnfyakvpJswdwNY4mQNjLf3d4Cexc7+sE/tYa3+UmwlNKhy2i3N/eSZYs8RIBNuhaHQhTYbHVHIIHyAbAxA/wjYHLbQDRUb4ST/yGJj7536aAyCDCyACJDDczy8BkaOkXWgncZDc7FWUCTr4nLwAj3KJVpXRc8eSeYPk4WgyKWfThJN716T1glFsdbNXBl29c60hCC6KrYU53cmLM0Mgy7vgXa9VNEiuWJZGwTEtEFD02Zk/9yGkJi+dYWn3lNBV8W5FrvK0OCBNBrDJeAd4u3KYF0tR8kGSbqfMBVEtt4QuJlegcZCMpw9lIn5fSvPiYjY7Ca+Q7pya8bQRSUxnthMcCApjK9vvbsrIi1DA1PLoLF7jqLSatiTZ6PvDOMFYBPWNgv2aKpgqzyohIxhLeaIzxRuKN76TrqYZ2vdthSrBtRPx6SBCO+lL5R1jvjt6y/A+bT9iTKTZcmRP4/lOAuYU4KEUU7sVNiJaCj0ke7Q1ac79Ow+u0kMwLK1eEuhuWqKRiHZqmj/aL8mp6BW0fxSNHn/N5J0YpfiKvngw08VnAp3ZT3/dCtr59QuPuXEf8iE7Y66mBBl345c2Vbp1vnoUNelYyhbQYmtOPD1TyYdsEycLZVc3FJLc542zNfEc2Po0NmjIi88/l7K5GNCyLi4D/NMnVUH/pLQ5mz1Yh+ovmt1hzPIiz+2i9+pIDX/JhhopPFdTdxob8cIto9kR0H9tONHYgwD3LTLyLlEM+kn9H7r5bk7erwDg2tbbiOdfloLiD1y9t+vZotxa0xsHCw0fcGePMn1kQH28x0pNKJURTA7cNQYQrZii6qYgCVoNT7ydSIzsTRU3LiJe0jSVqeKixIW/NkW645Ot2EYnWeuhVrg7r+Drp6d6NKGAE1mZ28Qva0fDMhFzjoCVWQ+mLQ+Ld33yMv5PeZsjxhxdmDzXVMCtXZ48KByl+/Dc81eA6Kf5uNRzFAyxZvd1ebesxz2j9yLPXEK2d2AJan37vN+WwhUFcU3l8zl2SHfs+c90Qmuulg2kjzpaWl56jy4mVXYStWZQiTufLw0q1bvWVT1EuQfeQrtSiXQUk8FFV1gEDTDN09XoKei6PhOFlPJhjn4i1bHDBo1dmHizOkFyWwqwtMv7e6lgrP7FSx9McTvp0STSdh2FLuEyUYRCX+JHa4l/uSQS85BG9P2s+f1SZkyetP0GR5Tel+7A5CMgcaze11mrFRAoQo/ErR1jemivJCmWjAAtgb9rN65waS+Y43DtO6hRnyiLvcbZvdPtA5QX9hmIiYCPmV26JulmsZ5K7Pp2tJPLO31acJIhg6/NK1ZY/HwMAe1lJNQpoWOzm4jTIyE7FoAvYHqZKohheqXWx58KjkaTPvrmlyRehC2W8UXIsv5IcDeBS0p6owq/gpz0EguDm5XWrkqJgmo0h/0Hj/bEyWX6DhNZFFNO+IjygY0b+ZFfxA+ecjW7mHGORDYFqo1YZaV7mkcPwhg9Gtm7GlzmSkdXzTFe5KBSBkFExYDCDzcIkV+u0vX+ZSpKiMp34IOCAJMViGE5p2/+XmByRZEEUf/O9sWX+f5Wh8UW4MhsIUWL2DVgU/0eD1G/ANAZDVgH9INlbEIboESVhHDZLhkonTdXgsf5XB98cnKZJNzIRbALTP8EBXqgYZFNc6wY5VbJE8WZ+ektOQXKU3qOC2EHtA3q/+OVu7b1f3YsYcZU7OZTergU/Jg3Hmr9xKWKHJWP9LvzPsNMrhEnMaAhpgQw72R0OAN6n9o9JMsh7GDOeRYhebuw7mY3My6Kqe5LB1tKXqlPNRU6G0gDBH6pxzOb4ntL5Ht4w8FyzWa4vNrA2XIRO81lpFJL2422TrJFGhd+x6UWBl/mKMEzokA+qN2ljDBuIYN/rq2R4h0vtJt7MrmBikhYkKFgUF/Jxi7Xf2QUYLPy+S67mftIXjcU28W+BwZen8cGnlHbFECEwM1tNFSf62+UEv7+upX+4bDZRpzXQQ3LYVrcXoPEfjwE6j3gBqdGTFy9ZGBdkXhHy0oCaBlGwFdbzdiPPWIDGP5EIY2nrXhq458Ie/nkOxnWnYi9LihhBxMDHX61LL+eNGzD7tMVdZbJms9Gv6EA4+zfEDi6E0nus8qJwY17FFf4xHq4eFhraFxFClgxYHJWOHonKmWgQhWbE7Q1gEVp/+9RGfq0n3OdEsofxXEeW/ueHvcqNjEPqRrNuG/3lzTqty1figGnxJXiHgmeAJhwNz1catHp48Rop15+Kk1RAQ4e4ariEb6BefXRHAMCUl6sYgmxjdBvxZN796DhohElqUpHsMiwh/8WnYPNiIPGOgKIOSCNGmfAxGMRyU6xYmnU1we0twRwNcteqaRADIKMv2WgzLzpePHpmd+E4e2ZIi8pmKF+GuZUHruwBKoYfnkKRRl/gwKDE8i/7FHQYw3FOxZawXTkgo3+ByBVq5F0gLgdSX7Kd4KezTeYRgFfGJJDHjz7sQo9FxjtCBzyse+y3vc0Ckx9VhQfaau1e6iHQre9e2H3EF0v7VQ1Dy5vfc56Xn0yTrTkHB5Iyfy1PTuZXPOO5Dns9P2z/yMqV/hrPfS1Aoi8IhNayzhuWgUxHatZ3NkYezs81QCb60P9iuN4eg5Mq0eop9EhSxMVhK/U89jClDrcr/vtREdsGlU2McntmopQTbjaJxT7tGecDsFFiwWCyxQAJEsb9b81vhDgtJ+WAhctY49C7k0Pu6MMV+FA5qEJgSSNS4TctV/KIz7OI9GPQInlrZM7mMuz2CNTeABtfbLNFCpp9cGQsopwXN5J2+gfKl1bff9h4gRkBLls9f/bBytz9eQLUkoU5hD6Xk3v5Pe6mPdlYff91iESo5v3ky7B/cu1GvQp7qlPkhwSQ/IhIP4qMSuTeJ6s7g720fFogldRhYykCPXhH5ET6lOFPivH7tkfI/hG6a5RaW45Q9sJKGtZoRCZAtStWr+kwcOlSJsX8bPMek5AHFtX4ltgeWYPZNcdLSFsaTFFBJbyJl5KQJvAX0eZN1XkPy0C3XCKgQvoaF3AChiAPvyrD5CiCWsBggTylhiWK7asMw72z+C+VZkqyRdQFjxYp6x+AaUR0TBntesoIGW3onO3sTPBTz+Kj8Ako/Dy7TpM8gyvytDffrMjrGw+8MnOziaqfZoVs00vY/FY7GjGlAUG782aEy/q0vfP5p9zeJAnmUrTloRxyiG74YDlNjsuvriEkxrr87bdiHed6PMYpXubbu53lkYUFHHePwoqf4c+ifVfLnOKVeM1q2uy9huTCBcLdfIl7sPGzW4KcTQN/4UFl/dv86pH6tYixH0XgKf/HvnIQjqbPrGm1/r81vPO8/+u/JmQy967nyDAxPlnRKOvEIJl77Tws2WM7FF1+m6UgYrvIjy7iyTU7HhDZ80Uj98rMqs3Nv8I1XwvC9pfosU/uUoXo+WESO6J6HrJO0BvaSMAWjq94zaZ5aFfliqLTSIeKwgDG4oNO58pCT/I4QCQ0ZXRTK7pyp1nbmwPSfZLn+WQ6gVG/lSfPqzORWbSpP+u7v5HNEOCI//GcMtDMVJAFub3gH6wbKVwLMBpdlNN/wvWbeGkBCOKhthjA1b64rwrKzb4YmwjLOJS2M0IP1byqYnLsCJJhBtt/EZJWdMLL3xwaPfR0txeCm93NN6N5hYSgFb98XyWExyarYOak07a33jWuTsrEIksE0Cq5mbdU4DJ28KTBRMuYSNqUB0dXxVNZ/oblSJEGFtTklVRA1qXyyNARdSQcAawe/bpycI7uv6Jmqd0wy2IS5tk9zh48JpNnGu6CmnhxAkE70G7oLMWhQpZrtfJyCxrZsq+Hb1D8NsEggQm0nAMi70iJEoUkmg0/qvdMOX66GRV9eXi4BK3egCBY9kbYTqogDMYgd4J80qjVKtHjzzBoYMX8+wLMSBKCaR3MtXIjFfvSbqoW8aIls+5DNp3MGvMW0+cTAzZNp36c/jwizhhvlGfK5ctRP26wKMVPpmRTEHEpKgGzY4Vyy/fYLg8ob0lQ+jqMpkgUy2a9PmWThij/0JzmTPhUjSmpJIKkSDCZeRR8/QJNL9S6N417dfAK3yDW/CTNbmd71Suzp2CG7Gy+qgSKP7NbMRwvswpYO6BJgLbdYKSMt4oZ60RAaW8fP0OWk3EwRdtcGWJ7NQgayl6voQvmF7sxoEwv57xFB2qy6aANqsokNNlRGjOXNNfERjJoT+NLJ8LF6hJL13O5ikqhaj+Jum3llf6V3zU9gLOylG9metuAC130gaYoxd6/7Zvzdm5jC9nGm3xZOb25ICTtGZx9I0RNCrXNK3B8eF2jk7MAbcI5nJV8UHT4WEWMsEEQAK9bASsVIr9nIpnu/+yGZjBfwebYHueGYKL/mCMQ90iIqYEyKSSuNMZpROHE2EM1ZFVlx3L4SXvoxIO7EvQE15nMLP8trI7reIV6Ad4RHHqlHZaxojyE/05akmnOVHHRy1EPvh1ba2+WwJRe5P7FQk6Ns4A7Ft91lmPHRd9c6QXJuqROmWdDgbPA5/WGnfcujRrRKGsVtBIj0OaaliBB+ikzIGuGFpyRt/XdqzuX49/lbNKoH6HcKK+1/9h+idVle7h1+mqcT6/mT2b+DqlYF5CNuSBKRcy5d0WNKam7mzUBc6nGpaRZe7tWVvql/fhyEdi3ZR6O++BvzZ4bliZs9m2wIWBfjPeKGR+DN7/W8wa4FZv+LUkNV+UhkhelTTErvvsASzN7xB47EOvuG07BS7XjD9qGQyitc4H7SD5dNAsZskXIcc4uXYhvYrngUI67k09r/dQAdZcr9SzhjOE/ZB8GOKCT5gd+7PD7uVJ2MDGgCBKoPDdrBW423n7kAdL8zNr9aa9Dwi+s/dg7nIIbMIXDnUj7kygHh9f3CkXwLbJxDvHJyfu3aq0wsEvzFuV9J8CBfzksUv69+XtwK4thHpHVeh90FjFIGhwepl507shVw7N1IGyxjBpz7R82oCARinM7dKCTbvz/qZU4sZzSFyf1xOUNF5bfZXzNK0NXTH/gKr7maHSDtrILsuP3Zxk+TQ8lP+c6hwPSrft7fToHLdRJPOINCtj1wj/RNeLGePKlJabjSlC7F+dXE//cv4DXMympQjtbsrag5+HcJDmVWFhWl0rjPkRe4Q7U9X1IlSsEAgRm8I2Gz9MFf+N6bxAC1L1R8PTs1GKxidMnyiJKuQHapUuJ5OQv+8F1mzttFrbTxko4fKSvZVQnkb3JAoF/A4Ex1F+gg+VsVoLOctIhwMukZKQliwTT9Dzi67zBFKxZfbAEB+mCwj0w0AMuxvrucFwQY8Q4mffK5axaZkDyuiKiq/4Gs+IurtLwhPvY0fuq0D4Vbbsf6KU2CBd2JqOYR0lM6uZI2GBpzFzS7QSxLuuJ7YAHOQsu5FRG9akpuXRsupR64hp9YvZ6ToTnbaWm26Qy/f5JZqvjhPLaakMHGBg+TAR9ULHDj+gGqr5RGyqdNtWizXHUq33e/6piZH2jw7p9I1k+aJh+Q35CmW2z/CxQZhhCOAQbAkSbvNUsbekTTv0C4+fcdk+a9FzrUUbMtPahnIVNHYBPjibtMoVtA7M0lFj6dtOLzH54rm0OkXCP3NRIKBtPMZ9uK+aBIKXnjYBgh5xglYyuj6faos0fFfPlOinzisSdbS1ByB8BRxdsy24sJfBk/EtzedxYWIdJrp6LgSN8IEoK3amNoVr1P93YZ765hAfbUpU5v8wdO5QE9Uf48NuzT2vbcDXJ1/i/qWj3ZjhqKspX4+PRyyYfD7nZN7QIioe5IJn+g1Mq05rtYZznO5C84Q6ILmsgFtAkC9+Lwh7HF7xUssHn8tMQq5qrhHWSInoO/QOQK43MRCWHJUGYi9BlXbAcdy3XjlR+RrI4zRj2c2RzEeCj3+83vshOoUPFc/Td66be/ARQZHuYvRuj6/NV8PSWcTVFTVWMQo6aI0F7az+RT9NS7WWqvzENRJ3ALHw6pyASgoL7rJV1U16rbl++NipaVz9vQwbN/T4wk9F56mS/cql9u26FEprTNZcTtAQ0/PusTWhX56vYpu0E6hS9iwnI871YJk4XMtFW8MepEJZ43a3iGz8xmCEegzAy0S/ZXUPxusblDwgIzmZenbyYSUSkm9A9xvjplkYRvHUP/0w5NFTCp/ivE31c0USi2DA+eQfg7quijEYWMiTjnogiVSIhqOCfEyL19gvgkH/SONagg+EsjHJkHUmN8Q3dshf/Cu+pInsunYXwvq0lfBZ06GCFNfhfHbsllXIdC6IHT5qobF4JtHgU5C7zZXRqUvYwueMvJVhu1qKJglBAm1qJXPCG+o2/xLhMX09YjMhF37UUddjiJ13yDBNL5YqSqifu6mldcjqQIfR61RWBEJ7/5ClEwKV42tlH/YkyrmvhQqKpT/PgeLj2ne+XKh+PuaoldAL5fM89kMivw7eGeVr7PISj/NkBESqz714a/l97lDRQxvGlbtZIky1Xyww4v9sD9h5HoD58zZ6ZdiRsnzmMuMVX5NsEfLz+6heOLRsVFdlN31FS5DbLWqxmPFohHLaPjLLbIRGH4E20kT3KP019fWHGQN2n4frmmCiBBLdUS+YQbpS0eZXfvwudlCcXUDkBS80Ixion4n342SnzupkC+Jg+gF+FL52kX9CYVuBMm4A6ARvQByT6Au0gJHqB93ovd6SE8OIa0VGD0zWsbbG3Flzc0PL91MnR5Zcw+RgX54ulCF4aaeHvUrFR0iLFRWBj/8I40Ls7dZkOP9Y0A3xl/jr9FKsiFd5a9hZdUkVLgUfOnr08amLVxjtkDnwmCU96BebMsBqT33MqCvi5Qq0fNuYvM7Lue74+e6CY4WbKpaZDxOnaLam8fHZ5GmVIeKJ+qvuv6zqjlbo7cUUQUcPYieVqeyOvW5GHtABIOUPpmqmPmNtgYE6RZMK4KtyQqRD2RdQzbj3WplCu5szPvy9XlGIPa225ryEASLMGettgW/7HhHF0f+vX50oC0aOMhjITy3Lbsy5TgN2TVCjOOfbEfp17pL8tU/3pn6T6QDM4D2vK9PmYKPzxZ8YbekWuIzc4/ZqC65TodAbB97k6IlE/6TpUzYxwaDQvzD3d104cq+36lXYbIz0NF3qmgDiJhKW/GafFnJirciGEa0F3dSaxpybg0HvSIPi6hKIYopSFHm6iBWfifwrpmjSq/vTzWrqOsF7x8duvUw8Qew0a5lzP6dMYdwSViy1mpIpO7mmckzZuWN8PZV4YIA3DiKfcV01mWq+ve+s0AhHN8cj0C+hco86X5A/GSjtpg/6SjPl9gojvtHVfexungvs2SNwcW6Aj8t6SGbRD27a0uOWNoMzD6QB9iDY3NjCjx7JUH2+dDbVl/DJN1d3b5GSReFYjrH8YoY8970Orb3LDIMmXsszRhLlbFF3VphImLQBR+N37EhiGmbFegMY3MTleabedChfQDIfHkYjwSaOBfn0O++BE3ARiinSTXx3hMwE31qtQhAQW5o243hFlB+Gtzugi/C87+QQoOPztE5z5Czr4JTDX/0NjSayKcXcaoXriiN7zdOXoeLy5Z6gdmhlNThV88b35+Hc/p+My9uxUIY3LcQFoNIwM0Hry2U4COGjXi+MYxrX07vPaI/LVQDhWzbemkI1L/Ryeb94K4hdX5GPopkZD+WD7u0RKmmaOwRNB+V5fSICtT4g0EIr2P1iC7jakh4HZMGMGa21e6EJX95B4ip/7GZIOVv/pkg+rnzd58PWEJ+iGVy44iOhrb1tRli+YqpVomU9ELap+ovqxz/AZXAir86ufyD8PQPfbR2+RamUXR/T16+ND1Prh4YNRqwKqEGuf7YAXmu6GuidKZBLhyirJmhyGeA7UI5YV6SNbdApVMkOV63/JFpnx3iI43FtvBSqcWuzlF4E4sSfnOPUYIAYTfx0pNyof5gEZDH8QBYktJxRUzApIDpzAGc6OIkOBCp5d58EQiKu13AGUXVe16PDZQ3FbxuzUTtnRKYlUGUadbatn6QS0LdQewJsflYlhwA+qUeMK7T0M7XfHfJ+780j4qLsORMzZVvoIIwQQRR8rP4MAHxn+pAWoTTqgWCfzWiJk4BlEaSGxcRd48i31FQqKWVOKuczkTsLUtg/IHOqVmO0MntxyYokb0bSuBUpsTBbUyvxZmVksKjFgYkV2nI02WFOueVA2tGLRQiA609rv2RoqF5BDWKwMfbKZ6sfddArGVzssNE6ygz9uG2MB32Np/OT8urh0TI1sMUJ+K4Vr7U35YdeRcqR0qNy0tJOEFbLZkmOXAu4c9ffSNjvRFN6m9LU0Rus72Df5cIZBh36XT+NXJVF50C51ILRSm8SS2GgwIw8NFQRBNuUUDC/nTWGTsMrb02uQ1gUZ6d+KmPbaKpxPy3/McTJUaGmnC3Zv7qmj98bLl6tMx+QDDct+12jAySMRQiCj8vCh79XEj8H4N+uXKI7V6m3Rcw5TU1DDi2UEq4ENDqF3N+696EFAhl81nhHbrSSB1x+SVn/LzwYl58L4I2y0qYBKQbhAtKJ0IVJGIsSrRaj6AO2C0IUmm33+qoWfyuWSS/joSyblwLjwsZcghFp56WDWOAeI32Z8NCdDp/kDEkbPREBtxRrGNY8Dyz0GeVQmpUxl9DeqQbRI77gEeZNGhWdKnUMbRnu3e1oAsN2NAxcMI+60yxjmBM3sDz9Na6uYFU+146O+bp+5J9fNWX++UN/loECH0u7Qtc0tkoaKa/3k6TZqOe4FoTjQkDsrLkVHp18kJnihO8CipW90NkZwwnNP433bUo2QHh09PMNfJ4+mtE5E1TRyWaMrAl16CFZdiDTVcXZtuLG1r2WFgQj8nC0U8ZgFAdwkZfk4xoidlNBxgAbp7cbYV9RsoybLFgH2VP7ImqznFBCM0izF2zbvzac5PPLjb3Aujg25/jKREyy/8kUMSF62m5DssCYX5EUwK4ChuD/I3nS+NfGjU/oHM4+DFGR7eW1ukcdYtGujfM2C50YjZBV+nmdVU+My3JqpN4CdfwzsYiaX249rSsMUglDRkfCAKBDLbYw+HCXs1mPmcSRM1dRbxbZvBqTaDEuE+gF07bTCaduIzjHi0lzR2IN+e9gkmtJCLflM5YTf44LrC48Up2eS26F6Y9E+kvMZ8xkNHJzRsEh2TO1r/++JJ0kXP50qVEGvosxQYhBqLBQkMW78aQVmo5nzN7vBgyHRwkCsysoRu15X5TfzKRA7jT65iZr0+ERH1mOS1clOW/0arZLrKqyy0E2OfQTkK12Hj02RSdy4oMMSJG6fF7sspO+tiDAz9rRit+WO0NgjDvWfsTopXr0kXmv3tLLMULCfyx8JGANRtqIb0jH5EkUKQhGk9iK3+lumjrrxxGYUUgy2gRbrgHERUkV/iV9RyYiX46VYQuBqCK4m1PEym40d/AH4HQqj0vL4IuooqcZUt4nZckfQb7j4gDc0bl8aFSi5DqYedY5R+eEUgZ4eG94YJEXGTKMZr46NXfp3O4STQkcfZbvmj94jo9e7umCp8yP9lFecX09gzx9gQ83hD5sCE6ZlBRSlDthFwhZbFRnVxzmrnelyueFmarqz6CttMC6U5voJZqK7uO3KVS91h7AApOReiLk4AUQABKI49/5NEij3xQv7UdXSdPc8DAkUY8BS5HzBCnx6px3Ach7xMm9hUfX4OLIdysFiCAssJL7pI2Lvfk4AdXrO3vFkQx5mxMLKeqFaGS1V6snwfUCeqUDV2jESkXHGgrtO1UF6z/fB8asrgEiyTJbpt0TLqrrd21JQ7earj/1JEfSQWobxlsfRp+7aSK4ml6VrYMLbC7qZYiyykmo10XCfECM57fWaE8opbQW8eANdMFYtRF2Gm/2CtLp2BWw7bnM5vcpAlu8uBTJUVMx17lxmVJf7BfDKqtI560Vp/FyLCZ9I+mZyo5Cv/T77SBDkZw1SRDBgHsRnfuGSmKwRl3B7YSSpDwyoKTM7HGpLXpFyM+WDMlfHXMa1WqobRkuOyS4HWuiHx4Qb7Cuu9qxNavttcnA8Lqs41pRzef9UNh7Iz4y0B7AQSLS8i83tuk67TBpV36zBvypbVOj9bsIxO6LPyCPJJnHKCQjLLW8cfV+ta/CDvW6XzAVl6bSCbtsE4mUjKSx54U5XXLfUX16cpeK8+fDo2r3uZtfxsoq1Utde7ogIEeCaOtxUhJLOe/yQaYwq8RKXW935jCmUK9HpbCm4E8rbSWozVDA+TBNOjQL+XI/RG+rBuex/388ryQ2cZnGBG8nN2BK5mC3Nd8FL3yUAcLeDv8T5gLKuSI0sqqxKDbO7Q5h7/MZPwpIhSOi447fffgGSmMFm63M14X1MJixdBMTuzOPn9KN3T3hONAgOk+AbzhMJxY3oWgwJkJClcen514KtaDXhzFSARC4K9NPtNGO51V6qh7mn4eooQXCgIyM/X1o8/Cz+iYj8lxcOEvkdPt8rdVOvreWYznsPZ6uADfMLXAfH2JRvxTgkrMc7qhBv4jOQMpSixTsWSXT/RsbbdnvW3gxm2+WMy6qmiajblyZCBmBScWaa06qEuUhNJS1BIwiUTHfZ8zfjZc9URrOGnL6qhk/qpIBHLfuURNdy9cqFGBguFibtOXQpQFWoVs9kawJQeKYqMR4/428xhFL5rBvwX9/nZMGD4Ghu413UDGtlILezctsVKUZ3rtdRcsq/fjkvHRVUbOlFwusjWzYhzMUGmIGp9VALgiczM8SSGdGcQpUS5HknaO5OsxjMAk8nQZ0lYYRTRmc/T6a4i/zjityZ6ylAenhauV2Q3wv6NTPgw4Cha7H83wYK8yiEBLN+NTdxWu9lqSL4hDL8FUBXpo2WeRWoZU3od/T3/RZfXaWbrDGrRQBZcVRuQn+Vx7I1sX7W8PAO8T7aqTfb+R2rfebcVnGW+56q+PkExJq5TUSdb40/O8T+lbGb5qDCLACqAas+AABe2aOEyXKoiK8bBGHr7WU502HfVCwehk1uGlZciKqrNa4OvgdEM8zPf4xP44F3pGJQQ10eO7p/FPLVxVFT/u6zV8/PfGvIfV0UVER9BsbV9LEymtOtjPgY5Cyj0Dp3Cj+Nf5r2mgKt8GfM0fMHXPE0Jw6+DbjBbkBP01fupLPGVfTeYTjMfEMbaRpaDHc2i7Z4XemogcQriBUY5soSVxBR0L1jzbxPlS3vI1zdWPHepJWU086t1LfC2mvhVGaBj1s6QCf7T3rK54AQZk0LOe6JUiF3/8i9l8B8ahaE1N5JLUYiQ4os0LsH4E8Nuf5zJjyMyjV90mV9799t5WMtCq02qttaSZWZMrlK7xo9/2yjuDyegUCa4493ek3ZfZhSjZ7NS/GPdsqYFDSj4fBuvURmD3YfnOslFqkldTxQclt8ghA6lZ+3wsXZfwnF/JQ7OSFQPS/BPJbV/C9u2LKD+nY9cJ0sFV9QdQrhzG5gsOnTQNdN+zVemUq/D/2ybIyaJqyAsn18vt6ydwI8uDmL1Y1aC/Bmu+gYMpI+tksWffNcxEI1yu33azjsLPhCB0MVYMmTEmGJd9r+yk0823zwpziUYhhUp1xsZkwLoK8tkOn/yz65bqOK0Rjq2GnErP7M+ZHs+vj2NQEMZeHmgT5Qq9mgscHJWAld6dnvJ+E3BhiiTVY65+FRTEOPVMWCoqwpUXRCZ2jeWmoid0cec8vaq0cPfS1phP02Eq9cnTcRAmb+DMfOQyyPCvMfmIe74fNKBcsVEcNSGu3Fi6J6ToG509wS/79fPS6x4AW3ufhYLTLD+hZr1QpUiCmFR6ZhNom8TM/ul2VJOckpNv256+/5nANj7mEL2TO88MG66ex0i/Z6yB/2dWyoAhfh7koITyPv+e3yJQR6IBRZVQvlDVp2QH/T2TRKWjaY9m6gB5+6vM057qMrNyyx15RWQoAUUpgJspTQRkqbf37Ejy2CAvVH9gmPZdts4jsyh5Hhy2z8lqMbOyoj/d763P7lGsw5DBbrPW6XnMO3thjwAWzK9cz1UXKLDVEMulNdjkKBCy8e1Dvp6aO3H/75g+acuW9U49eMcqqFrEJoavaV+UKWTxWNfrV6CqWx/v1myk3mQ238IsNJ4Ki7F3seFGvgrs0SLlzVo72S0uIy+e/XYOph0BgxhRCpDmoJHvx1CgEN5RBAI5NVGjXSQs/O6FwRVyExNx2gZt9ojsu/IdyoBox9qK0dCiGP4tqtlGGEITb029LX60kegbWRz0Kibs/gviETt4o4sshYn0bmiCf79mQ+pEloInc51U1awcYWuXNBthGRjiULaDNo5TUu39k9HQhi+ErvBMSsFs93pm+i9tMIMxFsnyA9UjM7b1CGVjtD+RxEVj+6OLKn1zSv6i8gjgyDUAcnNoQvzFQjXEhY9X2uKtluSiS+7OhUKGftzRhIp/scnEikInfVFJcERLPEWvN43y30R10igWEQAARRyYehACRXAIWqUNLBPH2yFd4KHL8YPbuhRD99v2SQkrFuUJ/sVRWzbPH7bqooXeLYi4mWV9IxxQLw3ji5NtH6mSi2O1Q1S+gHPhQF3if+cA3gMH4qoSSUxiNMuJ3z6JD4nav9CnP5qlhdIFhamkQYX2D1QgJKFA6H9Xs9HPHgEtLcOiqj4eY7fAYDfjYOfWO+/8DEeYFaX/k+aTcNwtfmvxWasW74uLehW7S7pwQ++7h45vcs1puaBPyFTDkY8Q1krtXYdTIDkMtwZuJAyUWIaZcfRsYX6YoNXZYEeJfG7HOfE/pBv4hma6YpYpDCFnQl3RlfmDXIL/9WQduYGADHJ9ANP2t8DTfKTsnLk9OYv95ATI/kCFMz2htimtOCC8E0/M3qHKVojjAG5e9Iw5l7gIW8BYmJj4+I18s48790nOP1SJ2pprGKpum1vb3pPlP+iKCs2itPBWwF1cxicmsTwRr+3ttAkEth0hzhLvrAkTmr/sTrDuGZWs26ihUzxHnK06piacojGrbJt4qZUxd6ZhSk2mQyDtBQhmBaMJpU8IAAAH7q3fX5IFyQyd9/BkMGPhCe8T49KVB9BB6xuty2r0xFX8jLNUwq7xRHzIFO0vHvW1UBTQizOeUy81Y6VFAzywXB5sOxLjyM28tRwpzMZAjQBYTOgJkIbU5AIFBG1rWWrMDQVC058IhNLbMqgFkKmk0UsAAAAAA==";
var N = _k(223);
var It = _k(207);
var mt = "panel_settings";
var kt = "panel_users";
var he = [_k(0), _k(1), _k(2), _k(3), _k(4), _k(5)];
var gr = [_k(0), _k(1), _k(2), _k(3)];
var be = [_k(6), _k(7), _k(8), _k(9)];
var z = "https://t.me/godp_panel";
var Zt = {
  mci: {
    fa: "همراه اول"
  },
  irancell: {
    fa: "ایرانسل"
  },
  rightel: {
    fa: "رایتل"
  },
  mkb: {
    fa: "مخابرات"
  },
  fiber: {
    fa: "فیبر نوری"
  },
  modem: {
    fa: "مودم TD-LTE"
  }
};
function Jt(a8) {
  let a10 = String(a8 || "").trim().toLowerCase();
  if (Zt[a10]) {
    return a10;
  } else {
    return "";
  }
}
var te = {
  chrome: {
    fa: "کروم (Chrome)"
  },
  firefox: {
    fa: "فایرفاکس (Firefox)"
  },
  safari: {
    fa: "سافاری (Safari)"
  },
  ios: {
    fa: "آیفون (iOS)"
  },
  android: {
    fa: "اندروید (Android)"
  },
  edge: {
    fa: "اج (Edge)"
  },
  random: {
    fa: "تصادفی (Random)"
  }
};
function dt(a15) {
  let a17 = String(a15 || "").trim().toLowerCase();
  if (te[a17]) {
    return a17;
  } else {
    return "chrome";
  }
}
var ft = new TextEncoder();
var hr = new TextDecoder();
function _t(a20) {
  let a22 = "";
  for (let a25 = 0; a25 < a20.length; a25++) {
    a22 += a20[a25].toString(16).padStart(2, _k(21));
  }
  return a22;
}
function br(a26) {
  let a28 = _t(a26);
  return a28.slice(0, 8) + _k(48) + a28.slice(8, 12) + _k(48) + a28.slice(12, 16) + _k(48) + a28.slice(16, 20) + _k(48) + a28.slice(20, 32);
}
function vr(a39, a40) {
  let a42 = new Uint8Array(a39.length + a40.length);
  a42.set(a39, 0);
  a42.set(a40, a39.length);
  return a42;
}
function pt(a45) {
  let a47 = new Uint8Array(a45 || 16);
  crypto.getRandomValues(a47);
  return _t(a47);
}
function g(a52, a53, a54) {
  const a56 = {
    [_k(54)]: "application/json; charset=utf-8",
    [_k(235)]: "no-store"
  };
  if (a54) {
    Object.assign(a56, a54);
  }
  return new Response(JSON.stringify(a52), {
    status: a53 || 200,
    headers: a56
  });
}
function ve(a59) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/.test(a59);
}
function mr(a60) {
  for (a60 = a60.replace(/-/g, "+").replace(/_/g, _k(140)); a60.length % 4;) {
    a60 += "=";
  }
  let a62 = atob(a60);
  let a63 = new Uint8Array(a62.length);
  for (let a70 = 0; a70 < a62.length; a70++) {
    a63[a70] = a62.charCodeAt(a70);
  }
  return a63;
}
function xr(a71) {
  let a73 = {};
  (a71 || "").split(";").forEach(function (a84) {
    let a88 = a84.indexOf("=");
    if (a88 > -1) {
      a73[a84.slice(0, a88).trim()] = a84.slice(a88 + 1).trim();
    }
  });
  return a73;
}
function me(a89) {
  if (!a89) {
    return {
      h: "",
      p: null
    };
  }
  if (a89.indexOf(_k(20)) > -1) {
    return {
      h: a89,
      p: null
    };
  }
  let a91 = a89.lastIndexOf(_k(19));
  if (a91 > -1 && /^\d+$/.test(a89.slice(a91 + 1))) {
    return {
      h: a89.slice(0, a91),
      p: +a89.slice(a91 + 1)
    };
  } else {
    return {
      h: a89,
      p: null
    };
  }
}
function Y(a96) {
  return (a96 || "").trim().replace(/^https?:\/\//i, "").replace(/\/+.*$/, "");
}
async function F(a100) {
  try {
    return await a100.json();
  } catch {
    return {};
  }
}
function Nt(a101) {
  return new Promise(function (_1) {
    setTimeout(_1, a101);
  });
}
function xe(a107) {
  a107 = +a107 || 0;
  let a109 = [_k(10), _k(11), _k(12), _k(13), _k(14), _k(15)];
  let a110 = 0;
  while (Math.abs(a107) >= 1024 && a110 < a109.length - 1) {
    a107 /= 1024;
    a110++;
  }
  return (a110 === 0 ? a107 : a107.toFixed(2)) + _k(16) + a109[a110];
}
function Ot(a123) {
  let a125 = (a123 || "").split(_k(17));
  if (a125.length !== 4) {
    return null;
  }
  let a126 = 0;
  for (let _2 = 0; _2 < 4; _2++) {
    let _3 = +a125[_2];
    if (!(_3 >= 0) || !(_3 <= 255)) {
      return null;
    }
    a126 = a126 * 256 + _3;
  }
  return a126 >>> 0;
}
function ee(a145) {
  a145 = (a145 || "").toLowerCase();
  if (a145.includes(_k(18))) {
    a145 = a145.split(_k(18))[0];
  }
  if (!a145.includes(_k(19))) {
    return null;
  }
  let a147 = a145.includes(_k(20));
  let a148 = [];
  let a149 = [];
  if (a147) {
    let _4 = a145.split(_k(20));
    if (_4.length > 2) {
      return null;
    }
    a148 = _4[0] ? _4[0].split(_k(19)) : [];
    a149 = _4[1] ? _4[1].split(_k(19)) : [];
  } else {
    a148 = a145.split(_k(19));
  }
  let a150 = function (_5) {
    if (_5.length && _5[_5.length - 1].includes(_k(17))) {
      let _6 = Ot(_5[_5.length - 1]);
      if (_6 === null) {
        return null;
      }
      _5 = _5.slice(0, -1);
      _5.push((_6 >>> 16 & 65535).toString(16), (_6 & 65535).toString(16));
    }
    return _5;
  };
  a148 = a150(a148);
  a149 = a150(a149);
  if (a148 === null || a149 === null) {
    return null;
  }
  let a151;
  if (a147) {
    let _7 = 8 - a148.length - a149.length;
    if (_7 < 1) {
      return null;
    }
    a151 = a148.concat(Array(_7).fill(_k(21)), a149);
  } else {
    if (a148.length !== 8) {
      return null;
    }
    a151 = a148;
  }
  let a152 = 0x0n;
  for (let _8 = 0; _8 < a151.length; _8++) {
    let _9 = a151[_8];
    if (!new RegExp(_k(22), "").test(_9)) {
      return null;
    }
    a152 = a152 << 0x10n | BigInt(parseInt(_9, 16));
  }
  return a152;
}
var yr = "162.158.0.0/15 172.64.0.0/13 173.245.48.0/20 103.21.244.0/22 103.22.200.0/22 103.31.4.0/22 141.101.64.0/18 108.162.192.0/18 190.93.240.0/20 188.114.96.0/20 197.234.240.0/22 198.41.128.0/17 131.0.72.0/22 104.16.0.0/13 104.24.0.0/14".split(_k(16)).map(function (a196) {
  let a198 = a196.split(_k(140));
  return [Ot(a198[0]), 32 - +a198[1]];
});
function re(a203) {
  return yr.some(function (_b) {
    return a203 >>> _b[1] === _b[0] >>> _b[1];
  });
}
var wr = ["2400:cb00::/32", "2606:4700::/32", "2803:f800::/32", "2405:b500::/32", "2405:8100::/32", "2a06:98c0::/29", "2c0f:f248::/32"].map(function (a217) {
  let a219 = a217.split(_k(140));
  let a220 = BigInt(128 - +a219[1]);
  return [ee(a219[0]) >> a220, a220];
});
function ye(a227) {
  if (a227 >> 0x20n === 0xffffn) {
    return re(Number(a227 & 0xffffffffn));
  } else {
    return wr.some(function (_c) {
      return a227 >> _c[1] === _c[0];
    });
  }
}
var Bt = new Map();
async function kr(a240) {
  let a242 = Date.now();
  let a243 = Bt.get(a240);
  if (a243 && a243.exp > a242) {
    return a243.v;
  }
  let a244 = false;
  try {
    for (let _d of [_k(23), _k(24)]) {
      let _f = await fetch(_k(25) + encodeURIComponent(a240) + _k(26) + _d, {
        headers: {
          accept: _k(27)
        },
        signal: AbortSignal.timeout(4000)
      });
      if (!_f.ok) {
        continue;
      }
      let _g = ((await _f.json()).Answer || []).filter(function (_h) {
        if (_d === _k(23)) {
          return _h.type === 1;
        } else {
          return _h.type === 28;
        }
      }).map(function (_i) {
        return _i.data;
      });
      for (let _j of _g) {
        if (_d === _k(23)) {
          let _k = Ot(_j);
          if (_k !== null && re(_k)) {
            a244 = true;
            break;
          }
        } else {
          let _l = ee(_j);
          if (_l !== null && ye(_l)) {
            a244 = true;
            break;
          }
        }
      }
      if (a244 || _g.length) {
        break;
      }
    }
  } catch {
    a244 = false;
  }
  if (Bt.size > 500) {
    Bt.clear();
  }
  Bt.set(a240, {
    v: a244,
    exp: a242 + 600000
  });
  return a244;
}
function _r(a283) {
  if (a283.length < 24) {
    return {
      need: 24
    };
  }
  let a285 = 18 + a283[17];
  if (a283.length < a285 + 3) {
    return {
      need: a285 + 3
    };
  }
  let a286 = a283[a285];
  let a287 = a283[a285 + 1] << 8 | a283[a285 + 2];
  let a288 = a285 + 3;
  let a289 = a283[a288];
  let a290;
  let a291;
  if (a289 === 1) {
    a290 = 4;
  } else if (a289 === 2) {
    if (a283.length < a288 + 2) {
      return {
        need: a288 + 2
      };
    }
    a290 = a283[a288 + 1];
  } else if (a289 === 3) {
    a290 = 16;
  } else {
    throw new Error(_k(28));
  }
  let a292 = a288 + 1 + (a289 === 2 ? 1 : 0);
  let a293 = a292 + a290;
  if (a283.length < a293) {
    return {
      need: a293
    };
  }
  if (a289 === 1) {
    a291 = Array.from(a283.slice(a292, a292 + 4)).join(_k(17));
  } else if (a289 === 2) {
    a291 = hr.decode(a283.slice(a292, a292 + a290));
  } else {
    let _m = [];
    for (let _n = 0; _n < 8; _n++) {
      _m.push((a283[a292 + _n * 2] << 8 | a283[a292 + _n * 2 + 1]).toString(16));
    }
    a291 = _m.join(_k(19));
  }
  return {
    uuid: br(a283.slice(1, 17)),
    cmd: a286,
    port: a287,
    address: a291,
    headerLen: a293
  };
}
function Cr(a339, a340) {
  return new ReadableStream({
    start(_o) {
      if (a340 && a340.length) {
        _o.enqueue(a340);
      }
      a339.addEventListener(_k(29), function (_p) {
        let _q = _p.data;
        try {
          _o.enqueue(typeof _q == _k(30) ? ft.encode(_q) : new Uint8Array(_q));
        } catch {}
      });
      a339.addEventListener(_k(31), function () {
        try {
          _o.close();
        } catch {}
      });
      a339.addEventListener(_k(32), function () {
        try {
          _o.error(new Error(_k(33)));
        } catch {}
      });
    },
    cancel() {
      try {
        a339.close();
      } catch {}
    }
  });
}
function we(a365, a366) {
  const a368 = {
    hostname: a365.h,
    port: a365.p || a366
  };
  let a369 = Wa(a368);
  return a369.opened.then(function () {
    return a369;
  }).catch(function (_s) {
    try {
      a369.close();
    } catch {}
    throw _s;
  });
}
function ke(a387, a388) {
  return new Promise(function (_u, _v) {
    let _w = a387.length;
    let _x = false;
    let _y = [];
    if (!_w) {
      _v(new Error(_k(34)));
      return;
    }
    a387.forEach(function (_z) {
      we(_z, a388).then(function (_10) {
        if (_x) {
          try {
            _10.close();
          } catch {}
          return;
        }
        _x = true;
        _u(_10);
      }).catch(function (_11) {
        _y.push(_z.h + _k(35) + (_11 && _11.message || _11) + _k(36));
        if (--_w === 0 && !_x) {
          _x = true;
          _v(new Error(_k(37) + _y.join(_k(38))));
        }
      });
    });
  });
}
async function Sr(a433, a434, a435, a436) {
  let a438 = false;
  let a439 = Ot(a433);
  if (a439 !== null) {
    a438 = re(a439);
  } else if (a433.indexOf(_k(19)) > -1) {
    let _12 = ee(a433);
    a438 = _12 !== null && ye(_12);
  } else {
    a438 = await kr(a433);
  }
  let a440 = [];
  for (let _13 of a435[_k(39)]) {
    let _14 = me(_13);
    if (_14.h) {
      a440.push(_14);
    }
  }
  const a441 = {
    h: a433,
    p: null
  };
  try {
    if (a438) {
      let _15 = a440.concat([a441]);
      let _16 = await ke(_15, a434);
      a436(_k(40) + a433 + _k(19) + a434 + _k(41) + _15.length + _k(36));
      return _16;
    }
    try {
      return await we(a441, a434);
    } catch (_17) {
      if (!a440.length) {
        throw _17;
      }
      let _18 = await ke(a440, a434);
      a436(_k(40) + a433 + _k(19) + a434 + _k(42) + a440.length + _k(43));
      return _18;
    }
  } catch (_19) {
    throw new Error(_k(44) + a433 + _k(19) + a434 + _k(45) + (_19 && _19.message || _19));
  }
}
function Mr(a522) {
  let a524 = "";
  for (let _1a = 0; _1a < a522.length; _1a++) {
    a524 += String.fromCharCode(a522[_1a]);
  }
  return btoa(a524).replace(new RegExp(_k(46), _k(47)), _k(48)).replace(new RegExp(_k(49), _k(47)), _k(50)).replace(new RegExp(_k(51), ""), "");
}
async function Tr(a528, a529, a530, a531) {
  a528.send(new Uint8Array([0, 0]));
  if (a531) {
    a531(0, 2);
  }
  let a533 = a530 && a530.length ? a530 : null;
  try {
    while (true) {
      let _1b = a533;
      a533 = null;
      if (!_1b) {
        let _1d = await a529.read();
        if (_1d.done) {
          break;
        }
        _1b = _1d.value;
      }
      if (!_1b || !_1b.length) {
        continue;
      }
      if (a531) {
        a531(_1b.length, 0);
      }
      let _1c = null;
      try {
        let _1e = await fetch(_k(52), {
          method: _k(53),
          headers: {
            [_k(54)]: _k(55),
            accept: _k(55)
          },
          body: _1b,
          signal: AbortSignal.timeout(8000)
        });
        if (_1e.ok) {
          _1c = new Uint8Array(await _1e.arrayBuffer());
        }
      } catch {}
      if (!_1c || !_1c.length) {
        try {
          let _1f = await fetch(_k(56) + Mr(_1b), {
            headers: {
              accept: _k(55)
            },
            signal: AbortSignal.timeout(8000)
          });
          if (_1f.ok) {
            _1c = new Uint8Array(await _1f.arrayBuffer());
          }
        } catch {}
      }
      if (!_1c || !_1c.length) {
        console.log(_k(57));
        break;
      }
      a528.send(new Uint8Array([_1c.length >> 8 & 255, _1c.length & 255]));
      a528.send(_1c);
      if (a531) {
        a531(0, _1c.length + 2);
      }
    }
  } catch (_1g) {
    console.log(_k(58) + (_1g && _1g.message || _1g));
  }
  try {
    a528.close();
  } catch {}
}
var Lt = new Map();
var Vt = 1000;
function Br(a555, a556) {
  if (!a556 || a556 <= 0) {
    return async function () {};
  }
  let a558 = a556 * 125000;
  if (Lt.size > 2000) {
    Lt.clear();
  }
  let a559 = Lt.get(a555);
  if (!a559) {
    a559 = {
      next: Date.now() - Vt
    };
    Lt.set(a555, a559);
  }
  return async function (_1h) {
    if (!_1h) {
      return;
    }
    let _1i = Date.now();
    if (a559.next < _1i - Vt) {
      a559.next = _1i - Vt;
    }
    a559.next += _1h / a558 * 1000;
    let _1j = a559.next - Date.now();
    if (_1j > 0) {
      await Nt(_1j);
    }
  };
}
var Q = new Map();
var _e = new Map();
var Ct = new Map();
var jt = new Map();
var Lr = 1800000;
var qr = 10485760;
var Ar = 900000;
var Er = 600000;
var Pr = 600000;
var zr = 30000;
function qt(a588, a589, a590) {
  let a591 = Q.get(a588);
  const a592 = {
    up: 0
  };
  a592.down = 0;
  if (!a591) {
    a591 = a592;
    Q.set(a588, a591);
  }
  a591.up += a589;
  a591.down += a590;
}
function Ut(a593) {
  return _k(59) + a593;
}
function jr(a597) {
  let a598 = Q.get(a597);
  const a599 = {
    up: a598 && a598.up || 0
  };
  a599.down = a598 && a598.down || 0;
  return a599;
}
function Ce(a600) {
  const a601 = {
    up: 0
  };
  a601.down = 0;
  Q.set(a600, a601);
  Ct.delete(a600);
  jt.delete(a600);
}
async function nt(a602, a603, a604) {
  let a606 = jr(a603);
  const a607 = {
    up: a606.up,
    down: a606.down
  };
  if (!a602.KV) {
    return a607;
  }
  let a608 = Date.now();
  let a609 = Ct.get(a603);
  if (!a604 && a609 && a608 - a609.t < zr) {
    return {
      up: a609.v.up + a606.up,
      down: a609.v.down + a606.down,
      f: a609.v.f || 0
    };
  }
  try {
    E(_k(60));
    let _1k = await a602.KV.get(Ut(a603), _k(61));
    let _1l = {
      up: _1k && _1k.up || 0,
      down: _1k && _1k.down || 0,
      f: _1k && _1k.f || 0
    };
    const _1m = {
      v: _1l,
      t: a608
    };
    Ct.set(a603, _1m);
    return {
      up: _1l.up + a606.up,
      down: _1l.down + a606.down,
      f: _1l.f
    };
  } catch {
    if (a609) {
      return {
        up: a609.v.up + a606.up,
        down: a609.v.down + a606.down
      };
    } else {
      return {
        up: a606.up,
        down: a606.down
      };
    }
  }
}
function At(a640, a641, a642) {
  let a644 = Q.get(a641);
  if (!a644 || !a644.up && !a644.down) {
    return Promise.resolve();
  }
  let a645 = Date.now();
  let a646 = a644.up + a644.down > qr;
  let a647 = a642 ? Er : a646 ? Ar : Lr;
  if (a645 - (jt.get(a641) || 0) < a647) {
    return Promise.resolve();
  }
  jt.set(a641, a645);
  Q.set(a641, {
    up: 0,
    down: 0
  });
  let a648 = a644.up;
  let a649 = a644.down;
  if (!a640.KV) {
    return Promise.resolve();
  }
  let a650 = (_e.get(a641) || Promise.resolve()).then(async function () {
    for (let _1n = 0; _1n < 3; _1n++) {
      try {
        let _1o = await nt(a640, a641, true);
        if (_1o.f && Date.now() - _1o.f < Pr) {
          let _1q = Q.get(a641) || {
            up: 0,
            down: 0
          };
          _1q.up += a648;
          _1q.down += a649;
          Q.set(a641, _1q);
          Ct.set(a641, {
            v: {
              up: _1o.up,
              down: _1o.down,
              f: _1o.f
            },
            t: Date.now()
          });
          return;
        }
        let _1p = {
          up: _1o.up + a648,
          down: _1o.down + a649,
          f: Date.now()
        };
        await ie(a640, Ut(a641), JSON.stringify(_1p), 2);
        Ct.set(a641, {
          v: {
            up: _1p.up,
            down: _1p.down,
            f: _1p.f
          },
          t: Date.now()
        });
        return;
      } catch (_1r) {
        if (_1n === 2) {
          let _1s = Q.get(a641) || {
            up: 0,
            down: 0
          };
          _1s.up += a648;
          _1s.down += a649;
          Q.set(a641, _1s);
          jt.set(a641, 0);
          console.log(_k(62) + (_1r && _1r.message || _1r));
        } else {
          await Nt((_1n + 1) * 400);
        }
      }
    }
  });
  _e.set(a641, a650);
  return a650;
}
var it = 0;
var ae = 0;
function ne(a713) {
  let a715 = String(a713 && a713.message || a713 || "");
  return a715.indexOf(_k(63)) >= 0 || new RegExp(_k(64), _k(65)).test(a715) || new RegExp(_k(66), _k(65)).test(a715);
}
function R(a720) {
  if (ne(a720)) {
    ae = Date.now();
    it = Math.max(it, Date.now() + 120000);
  }
}
async function st(a726, a727, a728) {
  if (Date.now() < it) {
    return {
      ok: false,
      err: _k(67)
    };
  }
  E(_k(60));
  let a730 = a728 || 2;
  for (let _1t = 0; _1t < a730; _1t++) {
    try {
      return {
        ok: true,
        v: await a726.KV.get(a727, _k(61))
      };
    } catch (_1u) {
      if (ne(_1u)) {
        it = Date.now() + 120000;
        return {
          ok: false,
          err: _1u && _1u.message || String(_1u)
        };
      }
      if (_1t === a730 - 1) {
        return {
          ok: false,
          err: _1u && _1u.message || String(_1u)
        };
      }
      await Nt(300);
    }
  }
}
async function ie(a747, a748, a749, a750) {
  if (Date.now() < it) {
    throw new Error(_k(67));
  }
  E(_k(68));
  let a752 = a750 || 4;
  let a753;
  for (let _1v = 0; _1v < a752; _1v++) {
    try {
      await a747.KV.put(a748, a749);
      it = 0;
      ae = 0;
      return true;
    } catch (_1w) {
      a753 = _1w;
      if (ne(_1w)) {
        ae = Date.now();
        it = Date.now() + 120000;
        throw a753;
      }
      if (_1v < a752 - 1) {
        await Nt((_1v + 1) * 350);
      }
    }
  }
  throw a753;
}
function J(a773) {
  let a775 = String(a773 && a773.message || a773 || "");
  if (a775.indexOf(_k(63)) >= 0 || new RegExp(_k(64), _k(65)).test(a775) || new RegExp(_k(66), _k(65)).test(a775)) {
    return _k(69);
  } else if (a775.indexOf(_k(70)) >= 0) {
    return _k(71);
  } else {
    return _k(72) + a775.slice(0, 90);
  }
}
function Rr(a782, a783, a784) {
  let a786 = _k(73) + a782 + _k(74) + a784;
  let a787 = {
    authorization: _k(75) + a783
  };
  function a788(_1x, _1y) {
    let _1z = new Error(_k(76) + _1y + _k(16) + _1x);
    _1z.status = _1x;
    throw _1z;
  }
  return {
    async get(_20, _21) {
      const _22 = {
        headers: a787
      };
      let _23 = await fetch(a786 + _k(77) + encodeURIComponent(_20), _22);
      if (_23.status === 404) {
        return null;
      }
      if (!_23.ok) {
        a788(_23.status, _k(78));
      }
      let _24 = await _23.text();
      if (_21 === _k(61)) {
        try {
          return JSON.parse(_24);
        } catch {
          return null;
        }
      }
      return _24;
    },
    async put(_25, _26) {
      let _27 = await fetch(a786 + _k(77) + encodeURIComponent(_25), {
        method: _k(79),
        headers: Object.assign({
          [_k(54)]: _k(80)
        }, a787),
        body: String(_26)
      });
      if (!_27.ok) {
        a788(_27.status, _k(81));
      }
    },
    async delete(_28) {
      let _29 = await fetch(a786 + _k(77) + encodeURIComponent(_28), {
        method: _k(82),
        headers: a787
      });
      if (!_29.ok && _29.status !== 404) {
        a788(_29.status, _k(83));
      }
    },
    async list(_2a) {
      let _2b = [];
      let _2c = _2a || {};
      if (_2c.limit) {
        _2b.push(_k(84) + _2c.limit);
      }
      if (_2c.cursor) {
        _2b.push(_k(85) + encodeURIComponent(_2c.cursor));
      }
      if (_2c.prefix) {
        _2b.push(_k(86) + encodeURIComponent(_2c.prefix));
      }
      const _2d = {
        headers: a787
      };
      let _2e = await fetch(a786 + _k(87) + (_2b.length ? _k(88) + _2b.join(_k(89)) : ""), _2d);
      if (!_2e.ok) {
        a788(_2e.status, _k(90));
      }
      let _2f = await _2e.json();
      let _2g = _2f && _2f.result_info || {};
      return {
        keys: (_2f && _2f.result || []).map(function (_2h) {
          const _2i = {
            name: _2h.name
          };
          return _2i;
        }),
        list_complete: !!_2g.list_complete,
        cursor: _2g.cursor || ""
      };
    }
  };
}
function Dr(a884) {
  if (a884.KV) {
    return a884;
  }
  let a886 = a884.REST_KV_TOKEN;
  let a887 = a884.REST_KV_ACC;
  let a888 = a884.REST_KV_NS;
  if (a886 && a887 && a888) {
    try {
      a884.KV = Rr(a887, a886, a888);
    } catch {}
  }
  return a884;
}
var wt = "panel_stats";
var Ir = 100000;
var Nr = 1073741824;
var Or = 100000;
var Se = 1000;
var Ur = 1000;
var L = {
  req: 0,
  reads: 0,
  writes: 0,
  dels: 0
};
var Me = 0;
var ue = false;
var dr = null;
var Za = 0;
var pr = false;
function Hr() {
  L.req++;
}
function E(a893) {
  if (a893 === _k(60)) {
    L.reads++;
  } else if (a893 === _k(68)) {
    L.writes++;
  } else {
    L.dels++;
  }
}
function St(a899) {
  return new Date(a899 || Date.now()).toISOString().slice(0, 10);
}
function Gr(a900) {
  let a902 = a900 || Date.now();
  return Math.max(0, Date.parse(St(a902) + _k(91)) + 86400000 - a902);
}
var Et = null;
var Ja = -600000;
var tn = 0;
async function Vr(a909) {
  let a911 = a909.CF_STATS_TOKEN;
  let a912 = a909.CF_ACCOUNT_ID;
  let a913 = Date.now();
  if (!a911 || !a912) {
    return null;
  }
  if (Et && a913 - Ja < 90000) {
    return Et;
  }
  if (a913 - tn < 60000) {
    return null;
  }
  let a914 = St(a913) + _k(92);
  let a915 = St(a913 - 518400000) + _k(92);
  let a916 = _k(93) + a912 + _k(94) + a914 + _k(95) + a914 + _k(96) + a915 + _k(97);
  let a917 = new AbortController();
  let a918 = setTimeout(function () {
    try {
      a917.abort();
    } catch {}
  }, 8000);
  try {
    const _2j = {
      query: a916
    };
    let _2k = await fetch(_k(98), {
      method: _k(53),
      headers: {
        authorization: _k(75) + a911,
        [_k(54)]: _k(99)
      },
      body: JSON.stringify(_2j),
      signal: a917.signal
    });
    let _2l = await _2k.json();
    if (!_2k.ok || !_2l || !_2l.data || _2l.errors) {
      throw new Error(_k(100));
    }
    let _2m = _2l.data.viewer.accounts && _2l.data.viewer.accounts[0];
    if (!_2m) {
      throw new Error(_k(101));
    }
    let _2n = 0;
    let _2o = 0;
    let _2p = 0;
    let _2q = 0;
    for (let _2u of _2m.req || []) {
      _2n += _2u.sum && _2u.sum.requests || 0;
    }
    for (let _2v of _2m.kv || []) {
      let _2w = _2v.sum && _2v.sum.requests || 0;
      let _2x = _2v.dimensions && _2v.dimensions.actionType;
      if (_2x === _k(102)) {
        _2p += _2w;
      } else if (_2x === _k(103)) {
        _2o += _2w;
      } else {
        _2q += _2w;
      }
    }
    let _2r = {};
    for (let _2y of _2m.hist || []) {
      let _2z = _2y.dimensions && _2y.dimensions.datetimeHour;
      if (!_2z) {
        continue;
      }
      let _30 = String(_2z).slice(0, 10);
      _2r[_30] = (_2r[_30] || 0) + (_2y.sum && _2y.sum.requests || 0);
    }
    let _2s = Object.keys(_2r).sort().slice(-7).map(function (_31) {
      const _32 = {
        d: _31,
        req: _2r[_31]
      };
      return _32;
    });
    const _2t = {
      req: _2n,
      reads: _2o,
      writes: _2p,
      dels: _2q,
      hist: _2s
    };
    Et = _2t;
    Ja = a913;
    return Et;
  } catch {
    tn = a913;
    return null;
  } finally {
    clearTimeout(a918);
  }
}
async function Kr(a984) {
  let a986 = 0;
  let a987 = 0;
  let a988 = 0;
  try {
    let _33;
    for (let _34 = 0; _34 < 5; _34++) {
      const _35 = {
        cursor: _33,
        limit: 500
      };
      let _36 = await a984.KV.list(_35);
      a988++;
      a987 += (_36.keys || []).length;
      for (let _37 of _36.keys || []) {
        try {
          let _38 = await a984.KV.get(_37.name);
          a988++;
          if (_38) {
            a986 += _38.length;
          }
        } catch {}
      }
      if (_36.list_complete || !_36.cursor) {
        break;
      }
      _33 = _36.cursor;
    }
  } catch {
    Te(a988);
    return null;
  }
  Te(a988);
  return {
    bytes: a986,
    keys: a987,
    at: Date.now()
  };
}
function Te(a1007) {
  L.reads += a1007;
}
async function Fr(a1008) {
  if (!a1008.KV) {
    L.req = 0;
    L.reads = 0;
    L.writes = 0;
    L.dels = 0;
    return;
  }
  let a1010 = St();
  E(_k(60));
  let a1011 = null;
  try {
    a1011 = await a1008.KV.get(wt, _k(61));
  } catch {}
  const a1012 = {
    v: 1
  };
  a1012.d = a1010;
  a1012.req = 0;
  a1012.reads = 0;
  a1012.writes = 0;
  a1012.dels = 0;
  a1012.hist = [];
  if (!a1011 || typeof a1011 != _k(104) || Array.isArray(a1011)) {
    a1011 = a1012;
  }
  if (a1011.d !== a1010) {
    let _39 = Array.isArray(a1011.hist) ? a1011.hist.slice() : [];
    for ((a1011.req || 0) > 0 && _39.push({
      d: a1011.d,
      req: a1011.req || 0
    }); _39.length > 7;) {
      _39.shift();
    }
    a1011.d = a1010;
    a1011.req = 0;
    a1011.reads = 0;
    a1011.writes = 0;
    a1011.dels = 0;
    a1011.hist = _39;
  }
  a1011.req = (a1011.req || 0) + L.req;
  a1011.reads = (a1011.reads || 0) + L.reads;
  a1011.writes = (a1011.writes || 0) + L.writes;
  a1011.dels = (a1011.dels || 0) + L.dels;
  L.req = 0;
  L.reads = 0;
  L.writes = 0;
  L.dels = 0;
  Me = Date.now();
  if (!((a1011.writes || 0) >= 850)) {
    try {
      await a1008.KV.put(wt, JSON.stringify(a1011));
      E(_k(68));
    } catch (_3a) {
      R(_3a);
    }
  }
}
function Be(a1043, a1044, a1045) {
  if (a1043.CF_STATS_TOKEN && a1043.CF_ACCOUNT_ID) {
    return;
  }
  let a1047 = L.req + L.reads + L.writes + L.dels;
  if (!a1047 || ue || !a1043.KV) {
    return;
  }
  let a1048 = Date.now();
  if (a1047 < 50 && a1048 - Me < (a1045 || 480000)) {
    return;
  }
  ue = true;
  let a1049 = Fr(a1043).catch(function () {}).then(function () {
    ue = false;
  });
  try {
    a1044.waitUntil(a1049);
  } catch {
    ue = false;
  }
}
async function $r(a1067) {
  let a1069 = Date.now();
  if (dr && a1069 - Za < 15000) {
    return dr;
  }
  let a1070 = St();
  let a1071 = null;
  if (a1067.KV) {
    E(_k(60));
    try {
      a1071 = await a1067.KV.get(wt, _k(61));
    } catch {}
  }
  const a1072 = {
    v: 1,
    d: a1070,
    req: 0,
    reads: 0,
    writes: 0,
    dels: 0,
    hist: []
  };
  if (!a1071 || typeof a1071 != _k(104) || Array.isArray(a1071)) {
    a1071 = a1072;
  }
  let a1073 = false;
  if (a1071.d !== a1070) {
    a1073 = true;
    a1071 = {
      v: 1,
      d: a1070,
      req: 0,
      reads: 0,
      writes: 0,
      dels: 0,
      hist: Array.isArray(a1071.hist) ? a1071.hist : []
    };
  }
  const a1074 = {
    bytes: a1071.kvBytes || 0,
    keys: a1071.kvKeys || 0,
    at: a1071.kvScanAt || 0
  };
  if (a1067.KV && (!a1067.CF_STATS_TOKEN || !a1067.CF_ACCOUNT_ID) && a1069 - (a1071.kvScanAt || 0) > 600000 && !pr) {
    pr = true;
    let _3b = await Kr(a1067);
    pr = false;
    if (_3b) {
      a1074.bytes = _3b.bytes;
      a1074.keys = _3b.keys;
      a1074.at = _3b.at;
      try {
        E(_k(60));
        let _3c = await a1067.KV.get(wt, _k(61));
        let _3d = _3c && typeof _3c == _k(104) && !Array.isArray(_3c) ? _3c : Object.assign({}, a1071);
        _3d.kvBytes = _3b.bytes;
        _3d.kvKeys = _3b.keys;
        _3d.kvScanAt = _3b.at;
        if (Date.now() - ae > 600000) {
          await a1067.KV.put(wt, JSON.stringify(_3d));
          E(_k(68));
        }
      } catch (_3e) {
        R(_3e);
      }
    }
  }
  const a1075 = {
    bytes: a1074.bytes,
    keys: a1074.keys,
    limit: Nr,
    scanAt: a1074.at
  };
  let a1076 = {
    date: a1070,
    requests: {
      used: (a1071.req || 0) + L.req,
      limit: Ir
    },
    kv: a1075,
    ops: {
      reads: (a1071.reads || 0) + L.reads,
      writes: (a1071.writes || 0) + L.writes,
      dels: (a1071.dels || 0) + L.dels,
      readLimit: Or,
      writeLimit: Se,
      delLimit: Ur
    },
    resetInMs: Gr(a1069),
    history: Array.isArray(a1071.hist) ? a1071.hist.slice(-7) : [],
    rollover: a1073,
    version: N,
    live: !!a1067.KV
  };
  let a1077 = await Vr(a1067);
  if (a1077) {
    a1076.requests.used = a1077.req;
    a1076.ops.reads = a1077.reads;
    a1076.ops.writes = a1077.writes;
    a1076.ops.dels = a1077.dels;
    if (a1077.hist && a1077.hist.length) {
      a1076.history = a1077.hist;
    }
    a1076.source = _k(105);
    a1076.kvWriteDead = a1077.writes >= Se;
  } else {
    a1076.source = _k(106);
    a1076.kvWriteDead = a1069 - ae < 1800000;
  }
  dr = a1076;
  Za = a1069;
  return a1076;
}
var xt = new Map();
var Le = 90000;
function Qr(a1114) {
  let a1116 = xt.get(a1114);
  return !!a1116 && !!(Date.now() - a1116 < Le);
}
function Xr(a1121) {
  xt.set(a1121, Date.now());
  if (xt.size > 400) {
    let _3f = Date.now() - Le;
    for (let [_3g, _3h] of xt) {
      if (_3h < _3f) {
        xt.delete(_3g);
      }
    }
  }
}
// شمارنده دقیق افراد متصل (بر پایه توکن‌های بازِ فعلی با حذف آنی هنگام قطع اتصال و تجمیع CGNAT موبایل)
var _localToks = new Map();
var qe = 65000;
function _cleanLocalToks() {
  let now = Date.now();
  for (let [k, v] of _localToks) {
    if (v.exp <= now) _localToks.delete(k);
  }
}
function _countPeopleFromList(entries) {
  let v4 = new Set(),
    v6 = new Set(),
    asnV4 = new Map(),
    asnV6 = new Map(),
    plain = new Set();
  for (let e of entries) {
    let ip = e.ip || "";
    let asn = e.asn || "";
    if (ip.indexOf(_k(107)) === 0) {
      v4.add(ip);
      if (asn) {
        let s = asnV4.get(asn);
        if (!s) {
          s = new Set();
          asnV4.set(asn, s);
        }
        s.add(ip);
      }
    } else if (ip.indexOf(_k(108)) === 0) {
      v6.add(ip);
      if (asn) {
        let s = asnV6.get(asn);
        if (!s) {
          s = new Set();
          asnV6.set(asn, s);
        }
        s.add(ip);
      }
    } else if (ip) {
      plain.add(ip);
    }
  }
  let dualOverlap = 0;
  for (let [asn, s4] of asnV4) {
    let s6 = asnV6.get(asn);
    if (s6) dualOverlap += Math.min(s4.size, s6.size);
  }
  let total = v4.size + v6.size - dualOverlap + plain.size;
  return entries.length > 0 ? Math.max(1, total) : 0;
}
function Wr(u) {}
function Yr(u) {}
function Zr(u) {
  _cleanLocalToks();
  let n = 0;
  for (let v of _localToks.values()) if (v.uuid === u) n++;
  return n;
}
function Jr() {
  _cleanLocalToks();
  let out = {};
  for (let v of _localToks.values()) out[v.uuid] = (out[v.uuid] || 0) + 1;
  return out;
}
function oe(rawIp) {
  if (!rawIp) return "";
  let s = String(rawIp).trim().slice(0, 45);
  if (s.indexOf(_k(19)) < 0) {
    let p = s.split(_k(17));
    if (p.length === 4) {
      let c = parseInt(p[2], 10);
      if (!isNaN(c)) return _k(107) + p[0] + _k(17) + p[1] + _k(17) + (c >> 4);
    }
    return _k(107) + s;
  }
  let parts = s.toLowerCase().split(_k(20));
  let left = parts[0] ? parts[0].split(_k(19)) : [];
  let right = parts.length > 1 && parts[1] ? parts[1].split(_k(19)) : [];
  let pad = Math.max(0, 8 - left.length - right.length);
  let full = left.concat(new Array(pad).fill(_k(21)), right);
  if (full.length === 8) {
    let pfx = full.slice(0, 3).join(_k(19));
    if (pfx) return _k(108) + pfx;
  }
  return _k(108) + s.toLowerCase();
}
function Ae(u, ip) {}
function ta(u) {
  _cleanLocalToks();
  let arr = [];
  for (let v of _localToks.values()) if (v.uuid === u) arr.push(v);
  return _countPeopleFromList(arr);
}
function ea(u, ip) {
  if (!ip) return false;
  let k = ip.indexOf(_k(107)) === 0 || ip.indexOf(_k(108)) === 0 ? ip : oe(ip);
  _cleanLocalToks();
  for (let v of _localToks.values()) if (v.uuid === u && v.ip === k) return true;
  return false;
}
var Kt = null;
function ht(env) {
  try {
    let ns = env && (env.LiveCounter || env.LIVECTR);
    if (ns) {
      Kt ||= ns.idFromName(_k(47));
      return ns.get(Kt);
    }
  } catch {}
  return null;
}
async function ra(env, uuid, maxPersons, ipKey, tmax, asn) {
  Ft = 0;
  fe = null;
  let stub = ht(env);
  if (stub) {
    try {
      let q = _k(109) + encodeURIComponent(uuid) + _k(110) + maxPersons + (ipKey ? _k(111) + encodeURIComponent(ipKey) : "") + (asn ? _k(112) + encodeURIComponent(asn) : "") + _k(113) + (+tmax || 40);
      let j = await (await stub.fetch(q)).json();
      if (j && typeof j.ok === _k(114)) return j.ok && j.token || null;
    } catch {}
  }
  let lim = Math.max(30, Math.min(200, +tmax || 40));
  if (Zr(uuid) >= lim || ipKey && !ea(uuid, ipKey) && ta(uuid) >= maxPersons) return null;
  let ltok = uuid.slice(0, 8) + _k(17) + Date.now().toString(36) + _k(17) + Math.random().toString(36).slice(2, 9);
  _localToks.set(ltok, {
    uuid: uuid,
    ip: ipKey || ltok,
    asn: String(asn || ""),
    exp: Date.now() + qe
  });
  return {
    local: true,
    tok: ltok,
    uuid: uuid
  };
}
async function aa(env, tokObj, ipKey, asn) {
  if (!tokObj) return;
  if (tokObj.local) {
    let r = _localToks.get(tokObj.tok);
    if (r) {
      r.exp = Date.now() + qe;
      if (ipKey) r.ip = ipKey;
      if (asn) r.asn = String(asn);
    }
    return;
  }
  let stub = ht(env);
  if (stub) {
    try {
      await stub.fetch(_k(115) + encodeURIComponent(tokObj) + (ipKey ? _k(111) + encodeURIComponent(ipKey) : "") + (asn ? _k(112) + encodeURIComponent(asn) : ""));
    } catch {}
  }
}
async function na(env, tokObj) {
  if (!tokObj) return;
  Ft = 0;
  fe = null;
  if (tokObj.local) {
    _localToks.delete(tokObj.tok);
    return;
  }
  let stub = ht(env);
  if (stub) {
    try {
      await stub.fetch(_k(116) + encodeURIComponent(tokObj));
      return;
    } catch {}
  }
}
var Ft = 0;
var fe = null;
async function Mt(env) {
  let stub = ht(env);
  if (stub) {
    let now = Date.now();
    if (fe && now - Ft < 1000) return fe;
    try {
      let j = await (await stub.fetch(_k(117))).json();
      if (j && typeof j === _k(104) && j.c && j.p) {
        fe = j;
        Ft = now;
        return j;
      }
    } catch {}
  }
  _cleanLocalToks();
  let c = {},
    byU = new Map();
  for (let v of _localToks.values()) {
    c[v.uuid] = (c[v.uuid] || 0) + 1;
    let arr = byU.get(v.uuid);
    if (!arr) {
      arr = [];
      byU.set(v.uuid, arr);
    }
    arr.push(v);
  }
  let p = {};
  for (let [u, arr] of byU) p[u] = _countPeopleFromList(arr);
  return {
    c: c,
    p: p
  };
}
/* ماژول پروکسی تلگرام (MTProto) در نسخه GOD حذف شده است — pa و rt نگه داشته شدند */
function pa(a1627) {
  let a1629 = String(a1627 ?? "");
  a1629 = a1629.replace(new RegExp(_k(134), _k(47)), "");
  a1629 = a1629.replace(new RegExp(_k(135), _k(47)), function (_53) {
    return String.fromCharCode(_53.charCodeAt(0) - 1776 + 48);
  });
  a1629 = a1629.replace(new RegExp(_k(136), _k(47)), function (_54) {
    return String.fromCharCode(_54.charCodeAt(0) - 1632 + 48);
  });
  a1629 = a1629.replace(new RegExp(_k(137), _k(47)), _k(19));
  a1629 = a1629.replace(new RegExp(_k(138), _k(47)), "");
  return a1629;
}
async function rt(a1642, a1643, a1644) {
  try {
    let _55 = await fetch(_k(139) + a1642 + _k(140) + a1643, {
      method: _k(53),
      headers: {
        [_k(54)]: _k(99)
      },
      body: JSON.stringify(a1644 || {})
    });
    let _56 = await _55.json().catch(function () {
      return {};
    });
    return {
      ok: _55.ok && _56.ok === true,
      result: _56.result,
      error: _56.description || _k(141) + _55.status
    };
  } catch (_57) {
    const _58 = {
      ok: false,
      error: _57 && _57.message || _k(142)
    };
    return _58;
  }
}
function Z(a1678) {
  return String(a1678 ?? "").replace(new RegExp(_k(89), _k(47)), _k(143)).replace(new RegExp(_k(144), _k(47)), _k(145)).replace(new RegExp(_k(146), _k(47)), _k(147));
}
function Re(a1682, a1683) {
  if (a1682) {
    if (a1682.enabled === false) {
      return _k(148);
    } else if (a1682.expiry && Date.now() >= a1682.expiry) {
      return _k(149);
    } else if (Array.isArray(a1682.ports) && a1682.ports.length && a1683 !== undefined && a1682.ports.indexOf(a1683) < 0) {
      return _k(150) + a1683 + _k(151);
    } else {
      return null;
    }
  } else {
    return _k(152);
  }
}
async function ua(a1697, a1698, a1699, a1700) {
  let a1702;
  let a1703;
  try {
    a1702 = await ce(a1700);
    a1703 = await I(a1700);
  } catch {
    try {
      a1698.close(1011);
    } catch {}
    return;
  }
  try {
    a1698.accept();
  } catch {}
  let a1704 = function (_59) {
    console.log(_k(153) + _59);
  };
  let a1705 = function (_5a, _5b) {
    a1704(_k(154) + _5b);
    try {
      a1698.close(_5a, _5b);
    } catch {}
  };
  let a1706 = Cr(a1698, a1699).getReader();
  let a1707 = new Uint8Array(0);
  try {
    let _5c = null;
    let _5d = true;
    while (true) {
      if (!_5d) {
        let _5p = await a1706.read();
        if (_5p.done) {
          try {
            a1698.close(1000);
          } catch {}
          return;
        }
        a1707 = vr(a1707, _5p.value);
      }
      _5d = false;
      try {
        _5c = _r(a1707);
      } catch (_5q) {
        a1704(_k(155) + _5q.message);
        try {
          a1698.close(1007, _k(156));
        } catch {}
        return;
      }
      if (!_5c.need) {
        break;
      }
      if (a1707.length > 8192) {
        a1705(1007, _k(157));
        return;
      }
    }
    if (!_5c || !_5c.uuid) {
      a1705(1007, _k(158));
      return;
    }
    let _5e;
    try {
      _5e = new URL(a1697.url);
    } catch {
      _5e = null;
    }
    let _5f = _5e ? +_5e.port || (_5e.protocol === _k(159) ? 443 : 80) : 443;
    let _5g = a1702;
    if (_5e) {
      let _5r = Y(_5e.searchParams.get(_k(160)) || "").slice(0, 100);
      if (_5r) {
        _5g = Object.assign({}, a1702, {
          [_k(39)]: [_5r].concat(a1702[_k(39)])
        });
      }
    }
    let _5h = a1703.users.find(function (_5s) {
      return _5s.uuid === _5c.uuid;
    });
    let _5i = Re(_5h, _5f);
    if (!_5i || !Qr(_5c.uuid)) {
      if (_5i) {
        let _5t = (await I(a1700, true)).users.find(function (_5u) {
          return _5u.uuid === _5c.uuid;
        });
        if (Re(_5t, _5f)) {
          Xr(_5c.uuid);
        } else {
          _5h = _5t;
          _5i = null;
        }
      }
    }
    if (_5i) {
      a1704(_k(154) + _5i + (_5i === _k(152) ? _k(16) + _5c.uuid : _k(161) + (_5h && _5h.name) + _k(36)));
      try {
        a1698.close(1008, _k(162));
      } catch {}
      return;
    }
    let _5j = _5h.quota || 0;
    if (_5j > 0) {
      let _5v = await nt(a1700, _5h.uuid);
      if (_5v.up + _5v.down >= _5j) {
        let _5w = (await I(a1700, true)).users.find(function (_5y) {
          return _5y.uuid === _5h.uuid;
        });
        let _5x = _5w && _5w.quota || 0;
        if (!_5w || _5x > 0 && (_5v = await nt(a1700, _5h.uuid)).up + _5v.down >= _5x) {
          a1705(1008, _k(163) + _5h.name);
          return;
        }
        _5h.quota = _5x;
      }
    }
    if (_5h && _5h.holdMs > 0) {
      try { await holdActivate(a1700, _5h.uuid); } catch (a1706h) {}
    }
    let _5k = a1707.slice(_5c.headerLen);
    if (_5c.cmd === 3) {
      a1705(1008, _k(164));
      return;
    }
    if (_5c.cmd === 2 && _5c.port !== 53) {
      a1705(1008, _k(165));
      return;
    }
    let _5l = _5h.maxConn || 10;
    let _5m = (a1697.headers.get(_k(166)) || a1697.headers.get(_k(167)) || "").slice(0, 45);
    let _5n = oe(_5m);
    let _5asn = String(a1697 && a1697.cf && a1697.cf.asn || "");
    let _5o = await ra(a1700, _5c.uuid, _5l, _5n, Math.max(30, Math.min(200, _5l * 5)), _5asn);
    if (!_5o) {
      a1705(1008, _k(168) + _5l + _k(169) + _5h.name);
      return;
    }
    let _5hb = setInterval(function () {
      aa(a1700, _5o, _5n, _5asn);
    }, 25000);
    try {
      const _5z = {
        n: _5k.length
      };
      let _60 = Br(_5h.uuid, _5h.speed);
      let _61 = {
        n: 0
      };
      qt(_5h.uuid, _5k.length, 0);
      let _62 = Date.now();
      let _63 = async function () {
        if (Date.now() - _62 < 30000) {
          return true;
        }
        _62 = Date.now();
        aa(a1700, _5o, _5n, _5asn);
        if (_5j > 0) {
          let _68 = await nt(a1700, _5h.uuid);
          let _69 = _68.up + _68.down;
          await At(a1700, _5h.uuid, _69 >= _5j);
          if (_69 >= _5j) {
            return false;
          }
        } else {
          await At(a1700, _5h.uuid);
        }
        return !_5h.expiry || !(Date.now() >= _5h.expiry);
      };
      if (_5c.cmd === 2) {
        await Tr(a1698, a1706, _5k, function (_6a, _6b) {
          if (_6a || _6b) {
            qt(_5h.uuid, _6a, _6b);
          }
        });
        await At(a1700, _5h.uuid);
        return;
      }
      let _64;
      try {
        _64 = await Sr(_5c.address, _5c.port, _5g, a1704);
      } catch (_6c) {
        a1704(_6c.message || String(_6c));
        try {
          a1698.close(1011, _k(170));
        } catch {}
        return;
      }
      a1698.send(new Uint8Array([0, 0]));
      let _65 = _64.writable.getWriter();
      let _66 = async function () {
        try {
          if (_5k.length) {
            await _65.write(_5k);
          }
        } catch {}
        try {
          while (true) {
            let _6d = await a1706.read();
            if (_6d.done) {
              break;
            }
            if (_6d.value && _6d.value.length) {
              qt(_5h.uuid, _6d.value.length, 0);
              _5z.n += _6d.value.length;
              await _60(_6d.value.length);
              await _65.write(_6d.value);
            }
          }
        } catch {}
        try {
          await _65.close();
        } catch {}
      }();
      let _67 = async function () {
        let _6e = _64.readable.getReader();
        try {
          while (true) {
            let _6f = await _6e.read();
            if (_6f.done) {
              break;
            }
            if (_6f.value && _6f.value.length) {
              qt(_5h.uuid, 0, _6f.value.length);
              _61.n += _6f.value.length;
              await _60(_6f.value.length);
              a1698.send(_6f.value);
            }
            if (!(await _63())) {
              a1704(_k(171) + _5h.name + _k(36));
              break;
            }
          }
        } catch {}
        try {
          a1698.close();
        } catch {}
        try {
          _64.close();
        } catch {}
      }();
      await Promise.allSettled([_66, _67]);
      await At(a1700, _5h.uuid);
      a1704(_k(172) + _5h.name + _k(173) + xe(_5z.n) + _k(174) + xe(_61.n));
    } finally {
      clearInterval(_5hb);
      try {
        await na(a1700, _5o);
      } catch {}
    }
  } catch (_6g) {
    a1704(_k(175) + (_6g && _6g.message || _6g));
    try {
      a1698.close(1011);
    } catch {}
  }
}
function De(a2464, a2465, a2466) {
  let a2468 = a2464.headers.get("sec-websocket-protocol") || "";
  let a2469 = new Uint8Array(0);
  if (a2468) {
    try {
      let a2473 = a2468.split(_k(133))[0].trim();
      if (a2473) {
        a2469 = mr(a2473);
      }
    } catch {}
  }
  let a2470 = new WebSocketPair();
  a2466.waitUntil(ua(a2464, a2470[1], a2469, a2465).catch(function () {}));
  return new Response(null, {
    status: 101,
    webSocket: a2470[0]
  });
}
var G = "data:image/webp;base64," + GOD_AVATAR;
var Ie = `<!doctype html>
<html dir="rtl" lang="fa">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#050b18">
<title>GOD — پنل مدیریت</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css">
<link rel="icon" href="${G}">
<style>
*{box-sizing:border-box;margin:0;padding:0}
:root{
  --g:214,176,62; --p:139,92,246;
  --bg0:#06040c; --bg1:#0b0716; --card:rgba(22,15,40,.78); --card2:rgba(14,9,28,.92);
  --line:rgba(139,92,246,.24); --line2:rgba(214,176,62,.40);
  --blue:#d6b03e; --cyan:#a78bfa; --txt:#f3eefc; --mut:#a89ec6; --mut2:#6f6590;
  --ok:#2fd98a; --warn:#ffb020; --bad:#ff5470; --rad:16px;
  --glow:0 0 24px rgba(139,92,246,.28); --accLt:#fbeeb8; --accHi:#f5dc8a;
  --accGrad:linear-gradient(135deg,#c79b2d,#f6dc82); --accGrad2:linear-gradient(90deg,#7c3aed,#d6b03e);
  --numGrad:linear-gradient(135deg,#f9e9a8,#d6b03e); --accTextGrad:linear-gradient(135deg,#fff6d6,#f5dc8a 45%,#c4a1ff);
  --cardGrad:linear-gradient(160deg,rgba(32,21,58,.9),rgba(12,8,24,.95));
  --sideGrad:linear-gradient(180deg,rgba(20,13,38,.97),rgba(8,5,16,.99));
  --ringGrad:linear-gradient(135deg,rgba(139,92,246,.55),rgba(139,92,246,0) 40%,rgba(214,176,62,.45) 85%);
  --conic:conic-gradient(from 0deg,#7c3aed,#f5dc8a,#a855f7,#7c3aed);
  --orbA:#2a1550; --orbB:#2a1550; --orbC:#2a1550; --star:#d6b03e;
}
html[data-skin="gold"]:root{
  --g:212,175,55; --p:150,140,120;
  --bg0:#08080b; --bg1:#0e0e12; --card:rgba(20,20,26,.80); --card2:rgba(12,12,16,.92);
  --line:rgba(255,255,255,.09); --line2:rgba(212,175,55,.40);
  --blue:#d4af37; --cyan:#f2d675; --txt:#f5f1e6; --mut:#a8a396; --mut2:#6e6a60;
  --glow:0 0 24px rgba(212,175,55,.22); --accLt:#fbeeb8; --accHi:#f2d675;
  --accGrad:linear-gradient(135deg,#c79b2d,#f6dc82); --accGrad2:linear-gradient(90deg,#b8932b,#f2d675);
  --numGrad:linear-gradient(135deg,#f9e9a8,#d4af37); --accTextGrad:linear-gradient(135deg,#fff6d6,#f2d675 60%,#d4af37);
  --cardGrad:linear-gradient(160deg,rgba(26,26,32,.92),rgba(12,12,16,.95));
  --sideGrad:linear-gradient(180deg,rgba(16,16,20,.98),rgba(8,8,11,.99));
  --ringGrad:linear-gradient(135deg,rgba(212,175,55,.55),rgba(212,175,55,0) 45%,rgba(212,175,55,.35) 90%);
  --conic:conic-gradient(from 0deg,#d4af37,#f6dc82,#8a6d1c,#d4af37);
}
html,body{height:100%}
body{font-family:Vazirmatn,'Segoe UI',Tahoma,sans-serif;background:var(--bg0);color:var(--txt);overflow-x:hidden}
body::before{content:'';position:fixed;inset:0;z-index:-2;background:
 radial-gradient(1000px 500px at 85% -10%,color-mix(in srgb,var(--blue) 20%,transparent),transparent 60%),
 radial-gradient(800px 420px at -10% 110%,color-mix(in srgb,var(--cyan) 14%,transparent),transparent 60%),
 linear-gradient(180deg,var(--bg0),var(--bg1))}
body::after{content:'';position:fixed;inset:0;z-index:-1;opacity:.5;pointer-events:none;
 background-image:radial-gradient(color-mix(in srgb,var(--blue) 10%,transparent) 1px,transparent 1px);background-size:26px 26px}
a{color:var(--cyan);text-decoration:none}
.hide{display:none!important}
::-webkit-scrollbar{width:9px;height:9px}::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--blue) 42%,#050a18);border-radius:9px}
input,textarea,select{font-family:inherit;background:rgba(5,10,24,.8);border:1px solid var(--line);color:var(--txt);border-radius:11px;padding:10px 13px;font-size:14px;outline:none;transition:border .2s,box-shadow .2s;width:100%}
input:focus,textarea:focus,select:focus{border-color:var(--blue);box-shadow:0 0 0 3px color-mix(in srgb,var(--blue) 18%,transparent)}
label{font-size:12.5px;color:var(--mut);display:block;margin:0 0 6px}
img.av{object-fit:cover;object-position:center;display:block}

/* ---------- آیکون‌های SVG (جایگزین ایموجی) ---------- */
.icn{width:1.05em;height:1.05em;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0;vertical-align:-0.18em}
.btn .icn{width:16px;height:16px}
.btn.icon .icn{width:15px;height:15px}
.eye{position:absolute;left:8px;top:50%;transform:translateY(-50%);background:transparent;border:none;cursor:pointer;color:var(--mut);padding:7px;display:flex;border-radius:8px}
.eye:hover{color:var(--accLt);background:color-mix(in srgb,var(--blue) 10%,transparent)}
.eye .icn{width:17px;height:17px}

.btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;border:none;cursor:pointer;border-radius:12px;
 padding:11px 20px;font-size:14px;font-weight:700;font-family:inherit;color:#fff;
 background:var(--accGrad);box-shadow:var(--glow);transition:transform .15s,filter .2s,box-shadow .2s}
.btn:hover{filter:brightness(1.13);transform:translateY(-1px)}
.btn:active{transform:translateY(0)}
.btn.ghost{background:color-mix(in srgb,var(--blue) 10%,transparent);border:1px solid var(--line2);box-shadow:none;color:var(--accLt)}
.btn.danger{background:linear-gradient(135deg,#e11d48,#f43f5e);box-shadow:0 0 18px rgba(244,63,94,.3)}
.btn.sm{padding:6px 12px;font-size:12.5px;border-radius:9px}
.btn.icon{padding:6px 10px;font-size:13px;border-radius:9px}
.chip{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;padding:4px 11px;border-radius:99px;border:1px solid var(--line2);color:var(--mut)}
.chip.on{color:var(--ok);border-color:rgba(47,217,138,.4)}
.chip.off{color:var(--bad);border-color:rgba(255,84,112,.4)}
.chip .dot{width:7px;height:7px;border-radius:99px;background:currentColor;box-shadow:0 0 8px currentColor}

/* ---------- صفحه ورود ---------- */
.scene{min-height:100vh;display:flex;align-items:center;justify-content:center;perspective:1200px;padding:22px;position:relative;overflow:hidden}
.card3d{width:408px;max-width:96vw;border-radius:26px;padding:40px 34px 30px;background:var(--cardGrad);
 border:1px solid var(--line2);box-shadow:0 34px 90px rgba(2,6,18,.8),0 0 46px color-mix(in srgb,var(--blue) 22%,transparent),inset 0 1px 0 rgba(150,190,255,.14);
 transform-style:preserve-3d;transition:transform .18s ease-out;position:relative;text-align:center}
.card3d::before{content:'';position:absolute;inset:-1px;border-radius:27px;padding:1px;pointer-events:none;
 background:var(--ringGrad);
 -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
/* ---------- لوگو و هاله چرخان ---------- */
.halo{width:118px;height:118px;margin:0 auto 16px;position:relative;display:grid;place-items:center;transform-style:preserve-3d;animation:logofloat 5.6s ease-in-out infinite}
.halo img{width:100%;height:100%;object-fit:cover;object-position:center;border-radius:50%;display:block;position:relative;z-index:2;box-shadow:0 0 34px color-mix(in srgb,var(--blue) 55%,transparent)}
.halo::before{content:'';position:absolute;inset:-7px;border-radius:50%;border:2px solid transparent;
 background:var(--conic) border-box;
 -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;
 animation:spin 5.5s linear infinite;filter:drop-shadow(0 0 10px color-mix(in srgb,var(--blue) 60%,transparent))}
.halo::after{content:'';position:absolute;inset:-20px;border-radius:50%;z-index:0;pointer-events:none;
 background:radial-gradient(circle,color-mix(in srgb,var(--blue) 22%,transparent),transparent 68%);animation:pulse 3.4s ease-in-out infinite}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes logofloat{0%,100%{transform:translateZ(46px) rotateY(-9deg) rotateX(5deg) translateY(0)}50%{transform:translateZ(46px) rotateY(9deg) rotateX(-5deg) translateY(-9px)}}
@keyframes pulse{0%,100%{opacity:.55;transform:scale(1)}50%{opacity:1;transform:scale(1.1)}}
.brand{font-size:34px;font-weight:900;letter-spacing:5px;transform:translateZ(34px);
 background:var(--accTextGrad);-webkit-background-clip:text;background-clip:text;color:transparent;
 text-shadow:0 0 34px color-mix(in srgb,var(--blue) 35%,transparent)}
.brand-sub{font-size:12.5px;color:var(--mut);margin:7px 0 26px;transform:translateZ(24px)}
.field{transform:translateZ(20px);margin-bottom:15px;text-align:right}
.pwrap-lg{position:relative;transform:translateZ(20px)}
.pwrap-lg input{padding-left:46px}
.card3d .btn{width:100%;padding:13px;font-size:15.5px;transform:translateZ(28px)}
.err{color:var(--bad);font-size:12.5px;min-height:17px;margin-top:9px}
.lg-chips{display:flex;gap:6px;justify-content:center;flex-wrap:wrap;margin-top:13px;transform:translateZ(16px)}
.lg-note{font-size:11px;color:var(--mut2);margin-top:11px;line-height:1.9;transform:translateZ(10px);display:flex;align-items:flex-start;gap:7px;text-align:right}
.lg-note .icn{width:15px;height:15px;margin-top:3px;flex-shrink:0;color:var(--accHi)}
.auth-foot{margin-top:22px;display:flex;align-items:center;justify-content:center;gap:9px;font-size:12px;color:var(--mut2);transform:translateZ(14px)}
.auth-foot img{width:17px;height:17px;object-fit:cover;border-radius:50%;opacity:.9}
.ver-chip{display:inline-block;font-size:10.5px;padding:2.5px 9px;border:1px solid var(--line2);border-radius:99px;color:var(--accHi);margin-top:14px;transform:translateZ(12px)}
.shine{position:absolute;top:0;left:-60%;width:45%;height:100%;transform:skewX(-18deg);
 background:linear-gradient(90deg,transparent,rgba(255,255,255,.07),transparent);animation:shine 5.2s ease-in-out infinite}
@keyframes shine{0%{left:-60%}55%,100%{left:130%}}

/* ---------- چیدمان پنل ---------- */
.app{display:flex;min-height:100vh}
aside{width:236px;flex-shrink:0;position:sticky;top:0;height:100vh;padding:20px 14px;display:flex;flex-direction:column;gap:5px;
 background:var(--sideGrad);border-left:1px solid var(--line);backdrop-filter:blur(12px)}
.side-brand{display:flex;align-items:center;gap:11px;padding:6px 8px 18px}
.side-brand img{width:46px;height:46px;object-fit:cover;border-radius:50%;box-shadow:0 0 20px color-mix(in srgb,var(--blue) 50%,transparent)}
.side-brand .nm{font-size:21px;font-weight:900;letter-spacing:2.5px;background:var(--accTextGrad);-webkit-background-clip:text;background-clip:text;color:transparent}
.side-brand .tg{font-size:10.5px;color:var(--mut2)}
.nav{display:flex;flex-direction:column;gap:4px}
.nav button{display:flex;align-items:center;gap:11px;padding:11.5px 13px;border:none;border-radius:12px;background:transparent;color:var(--mut);
 font-family:inherit;font-size:14px;font-weight:600;cursor:pointer;text-align:right;transition:background .18s,color .18s;position:relative}
.nav button svg{width:19px;height:19px;flex-shrink:0}
.nav button:hover{background:color-mix(in srgb,var(--blue) 9%,transparent);color:var(--accLt)}
.nav button.act{background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 28%,transparent),color-mix(in srgb,var(--cyan) 16%,transparent));color:#fff;box-shadow:inset 0 0 0 1px var(--line2),0 0 18px color-mix(in srgb,var(--blue) 16%,transparent)}
.nav .cnt{margin-right:auto;background:color-mix(in srgb,var(--blue) 20%,transparent);border:1px solid var(--line2);color:var(--accLt);font-size:10.5px;border-radius:99px;padding:1px 8px}
.side-foot{margin-top:auto;padding:13px 9px 4px;border-top:1px solid var(--line);font-size:11.5px;color:var(--mut2);display:flex;flex-direction:column;gap:7px}
.side-foot a{display:inline-flex;align-items:center;gap:6px}
main{flex:1;padding:22px 26px 40px;min-width:0}
.topbar{display:flex;align-items:center;gap:13px;margin-bottom:20px}
.topbar h1{font-size:20px;font-weight:800}
.topbar .sp{flex:1}
section.sec{display:none;animation:fadein .28s ease}
section.sec.act{display:block}
@keyframes fadein{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:none}}
.grid{display:grid;gap:14px}
.g-stats{grid-template-columns:repeat(auto-fit,minmax(168px,1fr))}
.g2{grid-template-columns:1.15fr .95fr}
.card{background:var(--card);border:1px solid var(--line);border-radius:var(--rad);padding:19px;backdrop-filter:blur(10px)}
.panel-card{background:var(--card);border:1px solid var(--line);border-radius:var(--rad);padding:22px;backdrop-filter:blur(10px)}
.panel-card h2{font-size:15.5px;font-weight:800;margin-bottom:15px;display:flex;align-items:center;gap:9px}
.panel-card h2 .ln{flex:1;height:1px;background:linear-gradient(90deg,var(--line2),transparent)}
.panel-card h2 .hic{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 32%,transparent),color-mix(in srgb,var(--cyan) 14%,transparent));border:1px solid var(--line2);color:var(--accLt);flex-shrink:0}
.panel-card h2 .hic .icn{width:16px;height:16px}

/* ---------- کارت‌ها و آمار ---------- */
.t3d{transform-style:preserve-3d;transition:transform .18s ease-out,box-shadow .25s;will-change:transform;position:relative;overflow:hidden}
.t3d:hover{box-shadow:0 18px 44px rgba(2,6,18,.5),0 0 30px color-mix(in srgb,var(--blue) 16%,transparent)}
.stat{position:relative}
.stat .stat-top{display:flex;align-items:center;gap:10px}
.stat .lbl{font-size:12.5px;color:var(--mut);display:flex;align-items:center;gap:8px}
.sic{width:37px;height:37px;border-radius:11px;display:grid;place-items:center;color:var(--accLt);flex-shrink:0;
 background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 34%,transparent),color-mix(in srgb,var(--cyan) 15%,transparent));border:1px solid var(--line2);
 box-shadow:0 8px 22px color-mix(in srgb,var(--blue) 22%,transparent),inset 0 1px 0 rgba(255,255,255,.14);transform:translateZ(24px)}
.sic .icn{width:18px;height:18px}
.stat .val{font-size:24px;font-weight:900;margin-top:10px;letter-spacing:.3px;transform:translateZ(14px)}
.stat .sub{font-size:11px;color:var(--mut2);margin-top:4px;transform:translateZ(8px)}
.stat.hl .val{background:var(--numGrad);-webkit-background-clip:text;background-clip:text;color:transparent}
.stat::after{content:'';position:absolute;top:0;left:-70%;width:45%;height:100%;transform:skewX(-18deg);pointer-events:none;
 background:linear-gradient(90deg,transparent,rgba(255,255,255,.05),transparent);animation:shine 6.5s ease-in-out infinite}
.stat:nth-child(2n)::after{animation-delay:-3s}
@media (hover:none){
 .stat{animation:cardfloat 6s ease-in-out infinite}
 .stat:nth-child(2n){animation-delay:-2s}.stat:nth-child(3n){animation-delay:-4s}
}
@keyframes cardfloat{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}

/* ---------- هیرو داشبورد ---------- */
.hero3d{perspective:1100px}
.hero-in{display:flex;align-items:center;gap:17px;padding:19px 21px;transform-style:preserve-3d;animation:herofloat 7s ease-in-out infinite}
@keyframes herofloat{0%,100%{transform:rotateX(1.3deg) rotateY(-1.7deg)}50%{transform:rotateX(-1.1deg) rotateY(1.9deg) translateY(-3px)}}
.hero-logo{width:66px;height:66px;border-radius:50%;padding:2.5px;flex-shrink:0;transform:translateZ(30px);
 background:var(--conic);box-shadow:0 12px 32px color-mix(in srgb,var(--blue) 40%,transparent)}
.hero-logo img{width:100%;height:100%;object-fit:cover;border-radius:50%;display:block}
.hero-t1{font-size:16.5px;font-weight:800}
.hero-t1 b{color:var(--accHi)}
.hero-t2{font-size:12px;color:var(--mut);margin-top:4px}
.hero-chips{display:flex;gap:7px;flex-wrap:wrap;margin-top:10px}
/* بیشترین مصرف */
.tu{margin-bottom:12px}
.tu:last-child{margin-bottom:2px}
.tu-h{display:flex;align-items:center;justify-content:space-between;font-size:12.5px;margin-bottom:5px;gap:9px}
.tu-n{font-weight:800;color:var(--txt);display:flex;align-items:center;gap:7px}
.tu-n .rk{width:19px;height:19px;border-radius:7px;display:grid;place-items:center;font-size:10px;font-weight:800;color:var(--accLt);background:color-mix(in srgb,var(--blue) 16%,transparent);border:1px solid var(--line2)}
.tu-v{font-size:11.5px;color:var(--mut);white-space:nowrap}
/* وضعیت سیستم */
.sysrow{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:9.5px 2px;border-bottom:1px dashed color-mix(in srgb,var(--blue) 14%,transparent);font-size:12.5px}
.sysrow:last-child{border-bottom:none}
.sysrow .k{color:var(--mut);display:flex;align-items:center;gap:8px}
.sysrow .k .icn{width:15px;height:15px;color:var(--accHi)}
.sysrow .v{font-weight:700;color:var(--accLt);display:flex;align-items:center;gap:6px;direction:ltr}
.stt{display:inline-flex;align-items:center;gap:5px;font-size:11px;padding:3px 10px;border-radius:99px}
.stt.on{color:var(--ok);background:rgba(47,217,138,.1)}
.stt.off{color:var(--bad);background:rgba(255,84,112,.1)}
.stt.exp{color:var(--warn);background:rgba(255,176,32,.1)}
.stt.ok{color:#34d399;background:rgba(52,211,153,.1)}
.stt.warn{color:#fbbf24;background:rgba(251,191,36,.1)}
.stt.bad{color:#f43f5e;background:rgba(244,63,94,.1)}

/* ---------- سهمیه‌های کلادفلر (پلن رایگان) ---------- */
.qgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(218px,1fr));gap:11px}
.qitem{border:1px solid var(--line);border-radius:14px;padding:13px 14px 12px;background:linear-gradient(160deg,rgba(6,11,26,.55),rgba(4,9,22,.4));position:relative;overflow:hidden}
.qitem::after{content:'';position:absolute;top:0;left:-70%;width:45%;height:100%;transform:skewX(-18deg);pointer-events:none;background:linear-gradient(90deg,transparent,rgba(255,255,255,.045),transparent);animation:shine 7.5s ease-in-out infinite}
.qitem:nth-child(2n)::after{animation-delay:-2.6s}
.qitem:nth-child(3n)::after{animation-delay:-4.4s}
.qh{display:flex;align-items:center;gap:8px;font-size:12.5px}
.qh .icn{width:16px;height:16px;color:var(--accHi)}
.qh .qn{font-weight:800;color:var(--txt)}
.qv{margin-right:auto;font-size:10.5px;color:var(--mut);direction:ltr;white-space:nowrap}
.qbar{height:9px;border-radius:99px;background:color-mix(in srgb,var(--blue) 12%,transparent);overflow:hidden;position:relative;margin:9px 0 8px}
.qbar i{display:block;height:100%;border-radius:99px;width:0;transition:width .9s cubic-bezier(.22,1,.36,1);position:relative;overflow:hidden}
.qbar i::after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,transparent,rgba(255,255,255,.38),transparent);transform:translateX(-110%);animation:qshine 2.8s ease-in-out infinite}
@keyframes qshine{0%{transform:translateX(-110%)}55%,100%{transform:translateX(110%)}}
.qbar i.ok{background:linear-gradient(90deg,#059669,#34d399);box-shadow:0 0 10px rgba(52,211,153,.4)}
.qbar i.warn{background:linear-gradient(90deg,#d97706,#fbbf24);box-shadow:0 0 10px rgba(251,191,36,.4)}
.qbar i.bad{background:linear-gradient(90deg,#e11d48,#f43f5e);box-shadow:0 0 10px rgba(244,63,94,.45)}
.qfoot{display:flex;align-items:center;justify-content:space-between;gap:8px}
.qpct{font-size:11px;font-weight:800;direction:ltr}
.qpct.ok{color:#34d399}.qpct.warn{color:#fbbf24}.qpct.bad{color:#f43f5e}
.qsub{font-size:10.5px;color:var(--mut2);margin-top:7px;line-height:1.7}
.qst{font-size:10px;padding:2.5px 9px;border-radius:99px;display:inline-flex;align-items:center;gap:5px;white-space:nowrap}
.qst::before{content:'';width:6px;height:6px;border-radius:99px;background:currentColor;box-shadow:0 0 7px currentColor}
.qst.ok{color:#34d399;background:rgba(52,211,153,.1)}
.qst.warn{color:#fbbf24;background:rgba(251,191,36,.1)}
.qst.bad{color:#f43f5e;background:rgba(244,63,94,.1)}
.qhist{display:flex;align-items:flex-end;gap:5px;height:52px;margin-top:7px}
.qhist .hb{flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;min-width:0;height:100%;justify-content:flex-end}
.qhist .hb i{display:block;width:100%;max-width:30px;border-radius:5px 5px 2px 2px;background:linear-gradient(180deg,var(--accHi),color-mix(in srgb,var(--blue) 70%,transparent));min-height:3px;opacity:.85;transition:height .7s cubic-bezier(.22,1,.36,1)}
.qhist .hb.today i{box-shadow:0 0 9px color-mix(in srgb,var(--cyan) 45%,transparent);opacity:1}
.qhist .hb span{font-size:8.5px;color:var(--mut2);white-space:nowrap}
.qmeta{display:flex;align-items:center;gap:6px 16px;flex-wrap:wrap;margin-top:13px;padding-top:12px;border-top:1px dashed color-mix(in srgb,var(--blue) 16%,transparent);font-size:11.5px;color:var(--mut)}
.qmeta .icn{width:14px;height:14px;color:var(--accHi);vertical-align:-2px}
.qmeta b{color:var(--accLt);font-weight:800}
.livchip{font-size:9.5px;padding:2px 9px;border-radius:99px;border:1px solid rgba(47,217,138,.4);color:var(--ok);background:rgba(47,217,138,.08);font-weight:700;display:inline-flex;align-items:center;gap:5px}
.livchip::before{content:'';width:6px;height:6px;border-radius:99px;background:currentColor;box-shadow:0 0 7px currentColor;animation:tw 2.2s ease-in-out infinite}
.qbanner{display:none;margin-top:13px;padding:11px 14px;border-radius:12px;border:1px solid rgba(255,99,99,.35);background:linear-gradient(135deg,rgba(255,99,99,.13),rgba(255,140,60,.06));font-size:12px;line-height:2;color:#ffb9b9;align-items:flex-start;gap:9px}
.qbanner b{color:#ff8f8f;font-weight:800}
.qbanner .icn{width:16px;height:16px;color:#ff8f8f;flex:none;margin-top:5px}
.qbanner .qb-cd{font-variant-numeric:tabular-nums;letter-spacing:.5px}
.qbanner.ok{border-color:rgba(47,217,138,.3);background:linear-gradient(135deg,rgba(47,217,138,.1),rgba(47,217,138,.04));color:#9fe8c4}
.qbanner.ok b,.qbanner.ok .icn{color:var(--ok)}
.frow{display:grid;gap:13px;margin-bottom:13px}
.f3{grid-template-columns:1fr 1fr 1fr}.f2{grid-template-columns:1fr 1fr}
.tblwrap{overflow-x:auto;border:1px solid var(--line);border-radius:14px}
table{width:100%;border-collapse:collapse;font-size:13px;min-width:820px}
th{background:rgba(10,19,42,.95);color:#9db7ea;font-size:11.5px;font-weight:700;text-align:right;padding:11px 13px;border-bottom:1px solid var(--line2);white-space:nowrap;position:sticky;top:0}
td{padding:11px 13px;border-bottom:1px solid color-mix(in srgb,var(--blue) 8%,transparent);vertical-align:middle}
tr:hover td{background:color-mix(in srgb,var(--blue) 4.5%,transparent)}
tr:last-child td{border-bottom:none}
th .icn{width:13px;height:13px;color:var(--accHi)}
.uname{font-weight:800;color:var(--txt)}
.uuuid{font-size:10.5px;color:var(--mut2);direction:ltr;text-align:right;max-width:130px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.pb{height:7px;background:color-mix(in srgb,var(--blue) 13%,transparent);border-radius:99px;overflow:hidden;min-width:90px}
.pb i{display:block;height:100%;border-radius:99px;background:var(--accGrad2);box-shadow:0 0 9px color-mix(in srgb,var(--cyan) 50%,transparent);transition:width .4s}
.pb i.warn{background:linear-gradient(90deg,#d97706,#fbbf24)}
.pb i.bad{background:linear-gradient(90deg,#e11d48,#f43f5e)}
.pb i.inf{background:linear-gradient(90deg,#0d9488,#2fd98a)}
.badge{display:inline-block;font-size:10px;padding:2.5px 8px;border-radius:99px;border:1px solid var(--line2);color:var(--accLt);margin:1.5px 0 1.5px 4px;direction:ltr}
.badge.tls{color:#7ee2b8;border-color:rgba(47,217,138,.35)}
.badge.p{color:#fcd34d;border-color:rgba(251,191,36,.3)}
.badge.op{color:#93c5fd;border-color:rgba(124,58,237,.45);background:rgba(124,58,237,.12);direction:rtl}
.badge.fp{color:#a5b4fc;border-color:rgba(99,102,241,.45);background:rgba(99,102,241,.12);direction:rtl;margin-right:4px}
.btn:disabled{opacity:.55;cursor:wait;transform:none;filter:none}
.row-acts .btn.icon{transition:transform .15s}
.row-acts .btn.icon:hover{transform:translateY(-2px) scale(1.06)}
.row-acts{display:flex;gap:5px;flex-wrap:wrap}
.mut{color:var(--mut2);font-size:12px}
.note{font-size:12.5px;line-height:1.9;color:var(--mut)}
.notice{border:1px solid rgba(255,176,32,.35);background:rgba(255,176,32,.07);color:#ffd88a;border-radius:13px;padding:13px 16px;font-size:13px;margin-bottom:15px;line-height:1.9}
.locknote{display:flex;gap:11px;align-items:flex-start;border:1px solid color-mix(in srgb,var(--blue) 30%,transparent);background:color-mix(in srgb,var(--blue) 8%,transparent);border-radius:14px;padding:13px 15px;font-size:12.5px;line-height:1.95;color:var(--accLt);margin-bottom:15px}
.locknote .icn{width:19px;height:19px;margin-top:4px;flex-shrink:0;color:var(--accHi)}
.lockchip{font-size:9.5px;padding:2px 9px;border-radius:99px;border:1px solid rgba(255,176,32,.45);color:#ffd88a;background:rgba(255,176,32,.09);font-weight:700;letter-spacing:.4px}
.roitem{display:inline-block;font-size:11px;direction:ltr;border:1px solid var(--line);border-radius:8px;padding:3.5px 10px;color:var(--accLt);background:rgba(4,9,22,.6);margin:0 0 5px 5px;font-family:ui-monospace,monospace}
.tgcard{display:flex;align-items:center;gap:13px;margin-top:15px}
.tgcard img{width:44px;height:44px;object-fit:cover;border-radius:50%;box-shadow:0 0 16px color-mix(in srgb,var(--blue) 40%,transparent)}
.tgi{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;color:var(--accHi);background:color-mix(in srgb,var(--blue) 14%,transparent);border:1px solid var(--line2);flex-shrink:0}
.tgi .icn{width:20px;height:20px}
.chk{display:flex;align-items:center;gap:8px;font-size:13px;color:var(--txt);cursor:pointer;user-select:none}
.chk input{width:16px;height:16px;accent-color:var(--blue)}
.pgrid{display:flex;flex-wrap:wrap;gap:7px}
.popt{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);border-radius:10px;padding:6px 11px;font-size:12.5px;cursor:pointer;transition:all .15s;color:var(--mut)}
.popt input{width:14px;height:14px;accent-color:var(--blue)}
.popt:has(input:checked){border-color:var(--blue);color:var(--txt);background:color-mix(in srgb,var(--blue) 13%,transparent);box-shadow:0 0 10px color-mix(in srgb,var(--blue) 15%,transparent)}
.lg{font-size:12px;color:var(--mut);margin-top:7px;line-height:1.9}

/* ---------- انتخابگر سفارشی (شیت مدرن — جایگزین dropdown خاموش سیستم) ---------- */
.pkfield{display:flex;align-items:center;gap:10px;background:rgba(5,10,24,.8);border:1px solid var(--line);color:var(--txt);border-radius:11px;padding:8px 13px;font-size:14px;cursor:pointer;transition:border .2s,box-shadow .2s;user-select:none;min-height:47px}
.pkfield:hover,.pkfield.open{border-color:var(--blue);box-shadow:0 0 12px color-mix(in srgb,var(--blue) 18%,transparent)}
.pkfield .pkic{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:color-mix(in srgb,var(--blue) 14%,transparent);border:1px solid var(--line2);flex-shrink:0;color:var(--accHi)}
.pkfield .pkic .icn{width:16px;height:16px}
.pkfield .pklbl{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-weight:600;font-size:13.5px}
.pkfield .pklbl.ph{color:var(--mut);font-weight:400}
.pkfield .pkchev{color:var(--mut);transition:transform .25s;flex-shrink:0;display:grid}
.pkfield.open .pkchev{transform:rotate(180deg)}
.pks-mask{position:fixed;inset:0;background:rgba(2,5,14,.72);backdrop-filter:blur(7px);z-index:140;display:flex;align-items:flex-end;justify-content:center;opacity:0;pointer-events:none;transition:opacity .22s}
.pks-mask.show{opacity:1;pointer-events:auto}
.pks{width:560px;max-width:100%;max-height:76vh;overflow:auto;background:var(--card2);border:1px solid var(--line2);border-bottom:none;border-radius:22px 22px 0 0;padding:9px 16px 22px;transform:translateY(46px);transition:transform .26s cubic-bezier(.2,.9,.3,1.1);box-shadow:0 -18px 50px rgba(0,0,0,.55)}
.pks-mask.show .pks{transform:translateY(0)}
.pks-grip{width:44px;height:4.5px;border-radius:99px;background:var(--line2);margin:4px auto 8px}
.pks-hd{display:flex;align-items:center;gap:9px;padding:4px 2px 11px;position:sticky;top:0;background:var(--card2);z-index:2}
.pks-hd b{font-size:14.5px}
.pks-hd .sp{flex:1}
.pks-hd .pkx{cursor:pointer;color:var(--mut);display:grid;padding:5px;border-radius:9px;border:1px solid var(--line);transition:all .15s}
.pks-hd .pkx:hover{color:var(--txt);border-color:var(--line2)}
.pkopt{display:flex;align-items:center;gap:12px;padding:10px 12px;border:1px solid transparent;border-radius:13px;cursor:pointer;transition:all .15s;margin-bottom:4px}
.pkopt:hover{background:color-mix(in srgb,var(--blue) 8%,transparent)}
.pkopt.sel{border-color:var(--blue);background:color-mix(in srgb,var(--blue) 12%,transparent);box-shadow:0 0 12px color-mix(in srgb,var(--blue) 14%,transparent)}
.pkopt .pkic{width:36px;height:36px;border-radius:11px;display:grid;place-items:center;flex-shrink:0;color:var(--accHi);background:color-mix(in srgb,var(--blue) 13%,transparent);border:1px solid var(--line2)}
.pkopt .pkic .icn{width:18px;height:18px}
.pkopt .pkt{flex:1;min-width:0}
.pkopt .pkt b{display:block;font-size:13.5px;color:var(--txt)}
.pkopt .pkt span{display:block;font-size:10.5px;color:var(--mut);margin-top:2px;line-height:1.7}
.pkopt .pkck{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;background:var(--accGrad);color:#fff;flex-shrink:0}
.pkopt .pkck .icn{width:12px;height:12px}
@media(min-width:640px){.pks-mask{align-items:center;padding:18px}.pks{border-radius:20px;border-bottom:1px solid var(--line2);max-height:80vh}}
/* ---------- مخزن آی‌پی پرسرعت ---------- */
.rpgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(215px,1fr));gap:8px;margin-top:9px}
.rpit{display:flex;align-items:center;gap:9px;border:1px solid var(--line);border-radius:11px;padding:8px 10px;background:rgba(5,10,24,.55);transition:border .15s,transform .15s}
.rpit:hover{border-color:var(--line2);transform:translateY(-1px)}
.rpit .rpi{width:28px;height:28px;border-radius:8px;display:grid;place-items:center;background:color-mix(in srgb,var(--cyan) 13%,transparent);border:1px solid var(--line2);color:var(--accHi);flex-shrink:0}
.rpit .rpi .icn{width:14px;height:14px}
.rpit .rpt{flex:1;min-width:0}
.rpit .rpt b{display:block;font-size:10.8px;direction:ltr;text-align:right;font-family:ui-monospace,monospace;color:var(--accLt);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.rpit .rpt span{display:block;font-size:9.3px;color:var(--mut);margin-top:1.5px}
.rpit .rpa{font-size:9.5px;font-weight:800;padding:4px 10px;border-radius:99px;border:1px solid var(--blue);color:var(--accHi);cursor:pointer;background:transparent;transition:all .15s;flex-shrink:0}
.rpit .rpa:hover{background:color-mix(in srgb,var(--blue) 16%,transparent)}
.rpit.in{border-color:color-mix(in srgb,var(--ok) 55%,transparent)}
.rpfl{font-style:normal;font-size:11px;margin-inline-end:3px;filter:drop-shadow(0 1px 1px rgba(0,0,0,.4))}
#rp-cc{font-size:10px;color:var(--accLt)}
#rp-cc b{color:var(--accHi)}
.rpit.in .rpa{border-color:var(--ok);color:var(--ok)}
.rpit.testing .rpa{opacity:.55;pointer-events:none}

/* ---------- فرم ساخت کاربر گروه‌بندی‌شده ---------- */
.fgrp{border:1px solid var(--line);border-radius:14px;padding:15px 15px 9px;margin-bottom:13px;background:rgba(6,11,26,.45);position:relative}
.fgrp::before{content:'';position:absolute;inset:0;border-radius:14px;pointer-events:none;opacity:0;transition:opacity .25s;
 background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 12%,transparent),transparent 45%,color-mix(in srgb,var(--cyan) 9%,transparent));}
.fgrp:hover::before{opacity:1}
.fgtitle{display:flex;align-items:center;gap:8px;font-size:12.5px;font-weight:800;color:var(--accLt);margin-bottom:12px}
.fgtitle .icn{width:15px;height:15px;color:var(--accHi)}
.fgtitle .fnum{width:19px;height:19px;border-radius:7px;display:grid;place-items:center;font-size:10px;font-weight:800;color:var(--accLt);background:color-mix(in srgb,var(--blue) 16%,transparent);border:1px solid var(--line2)}
.nu-preview{border:1px dashed var(--line2);border-radius:14px;padding:13px 15px;margin-top:6px;background:color-mix(in srgb,var(--blue) 5%,transparent)}
.nvp-title{font-size:12px;font-weight:800;color:var(--accLt);display:flex;align-items:center;gap:7px;margin-bottom:9px}
.nvp-grid{display:flex;gap:7px;flex-wrap:wrap}
.nvp{display:inline-flex;flex-direction:column;background:rgba(4,9,22,.6);border:1px solid var(--line);border-radius:10px;padding:6px 12px;min-width:88px}
.nvp .n1{font-size:9.5px;color:var(--mut2)}
.nvp .n2{font-size:12px;font-weight:800;color:var(--accLt);margin-top:2px}
.spin{animation:spin .9s linear infinite}

/* ---------- آواتار و فهرست کاربران تازه ---------- */
.rct{display:flex;align-items:center;gap:10px;padding:8.5px 2px;border-bottom:1px dashed color-mix(in srgb,var(--blue) 14%,transparent);font-size:12.5px}
.rct:last-child{border-bottom:none}
.uav{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:14px;color:var(--txt);flex-shrink:0;background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 55%,transparent),color-mix(in srgb,var(--cyan) 30%,transparent));border:1px solid var(--line2);box-shadow:0 4px 14px color-mix(in srgb,var(--blue) 28%,transparent)}
.rct .rn{font-weight:800;color:var(--txt)}
.rct .rv{margin-right:auto;font-size:11px;color:var(--mut);white-space:nowrap;display:flex;align-items:center;gap:6px}
.step{display:flex;align-items:flex-start;gap:10px;padding:8px 2px;font-size:12.5px;line-height:1.8}
.step .sn{width:22px;height:22px;border-radius:8px;display:grid;place-items:center;font-size:10.5px;font-weight:800;color:var(--accLt);background:color-mix(in srgb,var(--blue) 16%,transparent);border:1px solid var(--line2);flex-shrink:0;margin-top:2px}
.step .st-x{color:var(--mut)}
.step .st-x b{color:var(--accLt)}
.gstrow{display:flex;gap:7px;flex-wrap:wrap;margin-top:9px}
.gst{flex:1;min-width:110px;background:rgba(6,11,26,.65);border:1px solid var(--line);border-radius:11px;padding:9px 12px;text-align:center}
.gst .g1{font-size:10.5px;color:var(--mut2)}
.gst .g2v{font-size:13.5px;font-weight:800;color:var(--accLt);margin-top:3px}
.gst .g2v.hl{background:var(--numGrad);-webkit-background-clip:text;background-clip:text;color:transparent}
.panel-card.hoverglow{position:relative}
.panel-card.hoverglow::before{content:'';position:absolute;inset:-1px;border-radius:var(--rad);padding:1px;pointer-events:none;opacity:0;transition:opacity .25s;
 background:var(--ringGrad);
 -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.panel-card.hoverglow:hover::before{opacity:1}

/* ---------- مودال ---------- */
.mask{position:fixed;inset:0;background:rgba(2,5,14,.78);backdrop-filter:blur(6px);z-index:120;display:flex;align-items:center;justify-content:center;padding:18px}
.modal{width:620px;max-width:97vw;max-height:92vh;overflow:auto;background:var(--card2);border:1px solid var(--line2);border-radius:20px;padding:23px;
 box-shadow:0 30px 80px rgba(0,0,0,.7),0 0 40px color-mix(in srgb,var(--blue) 14%,transparent);animation:fadein .22s ease}
.modal h3{font-size:16px;margin-bottom:15px;display:flex;align-items:center;gap:9px}
.mfoot{display:flex;gap:9px;justify-content:flex-start;margin-top:17px}
.linkbox{display:flex;align-items:center;gap:8px;background:rgba(4,9,22,.85);border:1px solid var(--line);border-radius:11px;padding:9px 12px;margin-bottom:8px}
.linkbox code{flex:1;direction:ltr;text-align:left;font-size:11px;color:var(--accLt);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:ui-monospace,monospace}
.linkbox .cp{cursor:pointer;font-size:11px;padding:4px 10px;border-radius:8px;border:1px solid var(--line2);background:color-mix(in srgb,var(--blue) 10%,transparent);color:var(--accLt);white-space:nowrap;display:inline-flex;align-items:center;gap:5px}
.linkbox .cp:hover{background:color-mix(in srgb,var(--blue) 22%,transparent)}
.linkbox .cp .icn{width:12px;height:12px}
.qrwrap{display:flex;justify-content:center;padding:16px;background:#fff;border-radius:14px;margin:13px 0}
.qrwrap svg{width:230px;height:230px}
#toast{position:fixed;bottom:26px;right:50%;transform:translateX(50%);background:var(--accGrad);color:#fff;
 padding:11px 24px;border-radius:13px;font-size:13.5px;font-weight:700;box-shadow:0 12px 34px rgba(8,47,116,.5);z-index:160;animation:fadein .2s ease}
.sechd{display:flex;align-items:center;gap:11px;margin-bottom:14px;flex-wrap:wrap}
.sechd .sp{flex:1}
.inp-sm{max-width:220px}
.kbd{direction:ltr;display:inline-block;background:color-mix(in srgb,var(--blue) 12%,transparent);border:1px solid var(--line);border-radius:7px;padding:2px 8px;font-size:11px;color:var(--accLt)}
@media (max-width:900px){
 .app{flex-direction:column}
 .f3,.f2{grid-template-columns:1fr}
 .g2{grid-template-columns:1fr}
 .hero-in{flex-direction:column;text-align:center}
 .hero-chips{justify-content:center}
 .mask{padding:10px;align-items:center}
 .modal{width:100%;max-width:100%;max-height:calc(100vh - 20px);max-height:calc(100dvh - 20px);padding:18px 16px calc(20px + env(safe-area-inset-bottom));border-radius:18px;-webkit-overflow-scrolling:touch}
 #m-edit .modal{padding-bottom:0}
 #m-edit .mfoot{position:sticky;bottom:0;z-index:3;margin:14px -16px 0;padding:12px 16px calc(14px + env(safe-area-inset-bottom));background:var(--card2);border-top:1px solid var(--line)}
 #m-edit .mfoot .btn{flex:1}
 #toast{bottom:calc(76px + env(safe-area-inset-bottom))}
}
/* ---------- انیمیشن‌های میکرو و بخش تلگرام ---------- */
@keyframes fadeUp{from{opacity:0;transform:translateY(15px)}to{opacity:1;transform:none}}
@keyframes popIn{from{opacity:0;transform:scale(.9)}to{opacity:1;transform:scale(1)}}
@keyframes rippleX{to{transform:scale(3);opacity:0}}
@keyframes shineMove{0%{transform:translateX(-170%) skewX(-18deg)}100%{transform:translateX(280%) skewX(-18deg)}}
@keyframes livePulse{0%,100%{box-shadow:0 0 0 0 rgba(47,217,138,.5)}70%{box-shadow:0 0 0 7px rgba(47,217,138,0)}}
@keyframes gradShift{0%{background-position:0% 50%}50%{background-position:100% 50%}100%{background-position:0% 50%}}
@keyframes shakeX{0%,100%{transform:translateX(0)}20%{transform:translateX(-9px)}40%{transform:translateX(8px)}60%{transform:translateX(-6px)}80%{transform:translateX(4px)}}
@keyframes spinIn{from{opacity:0;transform:rotate(-120deg) scale(.6)}to{opacity:1;transform:rotate(0) scale(1)}}
/* دکمه‌ها: ریپل + فشردن + درخشش */
.btn{position:relative;overflow:hidden;transition:transform .16s cubic-bezier(.34,1.56,.64,1),filter .2s,box-shadow .2s}
.btn:hover{transform:translateY(-2px)}
.btn:active{transform:translateY(0) scale(.94)}
.btn:focus-visible{outline:2px solid var(--accHi);outline-offset:2px}
.btn:not(.ghost):not(.danger)::before{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.34) 50%,transparent 62%);transform:translateX(-170%) skewX(-18deg);pointer-events:none}
.btn:not(.ghost):not(.danger):hover::before{animation:shineMove .9s ease}
.btn.danger::before{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.3) 50%,transparent 62%);transform:translateX(-170%) skewX(-18deg);pointer-events:none}
.btn.danger:hover::before{animation:shineMove .9s ease}
.ripple{position:absolute;border-radius:50%;background:rgba(255,255,255,.38);pointer-events:none;animation:rippleX .65s ease-out forwards;z-index:1}
.ghost .ripple{background:color-mix(in srgb,var(--blue) 26%,transparent)}
.pkopt,.cp,.tsw,.roitem{position:relative;overflow:hidden}
/* ورود کارت‌ها با تاخیر پلکانی */
section.sec.act>*{animation:fadeUp .5s cubic-bezier(.22,.9,.36,1) both}
section.sec.act>*:nth-child(2){animation-delay:.06s}
section.sec.act>*:nth-child(3){animation-delay:.12s}
section.sec.act>*:nth-child(4){animation-delay:.18s}
section.sec.act>*:nth-child(5){animation-delay:.24s}
section.sec.act>*:nth-child(6){animation-delay:.3s}
section.sec.act>*:nth-child(7){animation-delay:.36s}
#login-card,#setup-card{animation:popIn .6s cubic-bezier(.34,1.56,.64,1)}
.card3d.shake{animation:shakeX .5s ease}
/* ردیف جدول + ناوبری */
tbody tr{transition:background .18s,transform .18s}
tbody tr:hover{background:color-mix(in srgb,var(--blue) 7%,transparent)}
.nav button{transition:transform .18s,background .18s,color .18s}
.nav button:hover{transform:translateX(-4px)}
.nav button.act{transform:none}
/* چیپ متصلین */
.conns{display:inline-flex;align-items:center;gap:7px;font-size:12px;font-weight:800;padding:4px 12px;border-radius:99px;border:1px solid var(--line2);color:var(--mut);background:rgba(4,9,22,.5)}
.conns.on{color:var(--ok);border-color:rgba(47,217,138,.45);background:rgba(47,217,138,.09)}
.conns i{width:8px;height:8px;border-radius:99px;background:currentColor;flex-shrink:0}
.conns.on i{animation:livePulse 1.7s infinite}
/* ===== بخش ${_k(244)} تلگرام ===== */
.tg-gen{display:flex;flex-direction:column;gap:12px}
.tg-big{width:100%;padding:15px;font-size:15.5px}
.tgres{border:1px dashed var(--line2);border-radius:15px;padding:15px;animation:popIn .4s cubic-bezier(.34,1.56,.64,1) both;background:rgba(4,9,22,.45)}
.tg-host{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:11px}
.tg-host b{font-family:ui-monospace,monospace;font-size:13.5px;color:var(--accLt);direction:ltr}
.tg-ms{font-size:11.5px;font-weight:800;padding:3px 11px;border-radius:99px;border:1px solid}
.tg-ms.g{color:var(--ok);border-color:rgba(47,217,138,.4);background:rgba(47,217,138,.08)}
.tg-ms.m{color:#ffd88a;border-color:rgba(255,176,32,.4);background:rgba(255,176,32,.08)}
.tg-ms.b{color:var(--bad);border-color:rgba(255,84,112,.4);background:rgba(255,84,112,.08)}
.tg-ok{font-size:11px;color:var(--ok);border:1px solid rgba(47,217,138,.4);background:rgba(47,217,138,.08);border-radius:99px;padding:3px 10px;font-weight:700}
.tg-links{display:flex;flex-direction:column;gap:8px}
.tg-hist{display:flex;gap:7px;flex-wrap:wrap;margin-top:4px}
.tg-hist span{font-size:10.5px;font-family:ui-monospace,monospace;direction:ltr;border:1px solid var(--line);border-radius:8px;padding:3px 9px;color:var(--mut);background:rgba(4,9,22,.55);animation:fadeUp .4s both}
.tg-sponsor{display:flex;align-items:center;gap:13px;border:1px solid color-mix(in srgb,#229ED9 36%,transparent);background:linear-gradient(135deg,rgba(34,158,217,.12),rgba(34,158,217,.03));border-radius:15px;padding:14px}
.tg-sponsor img{width:46px;height:46px;border-radius:50%;box-shadow:0 0 18px rgba(34,158,217,.45)}
.bot-status{display:flex;flex-direction:column;gap:7px;font-size:12.5px}
.bot-status .k{color:var(--mut);min-width:92px;display:inline-block}
.bot-status .v{font-weight:700;color:var(--txt)}
.stt-b{display:inline-flex;align-items:center;gap:6px;font-size:11.5px;font-weight:800;padding:3px 11px;border-radius:99px;border:1px solid}
.stt-b.on{color:var(--ok);border-color:rgba(47,217,138,.45);background:rgba(47,217,138,.09)}
.stt-b.off{color:var(--mut);border-color:var(--line2);background:rgba(4,9,22,.5)}
/* اسکرول‌بار و انتخاب رنگی */
::selection{background:color-mix(in srgb,var(--blue) 40%,transparent);color:#fff}
::-webkit-scrollbar{width:9px;height:9px}
::-webkit-scrollbar-thumb{background:color-mix(in srgb,var(--blue) 32%,transparent);border-radius:99px;border:2px solid var(--bg0)}
::-webkit-scrollbar-thumb:hover{background:color-mix(in srgb,var(--blue) 55%,transparent)}
::-webkit-scrollbar-track{background:transparent}
/* آیکون‌های رنگی متنوع (تنوع رنگی کارت‌ها) */
.panel-card:nth-child(4n) .hic{filter:hue-rotate(75deg)}
.panel-card:nth-child(4n+1) .hic{filter:hue-rotate(160deg)}
.panel-card:nth-child(4n+2) .hic{filter:hue-rotate(240deg)}
.card.stat:nth-child(6n) .sic{filter:hue-rotate(70deg)}
.card.stat:nth-child(6n+2) .sic{filter:hue-rotate(150deg)}
.card.stat:nth-child(6n+4) .sic{filter:hue-rotate(230deg)}
</style>
<script>try{if(localStorage.getItem("god-skin")==="gold")document.documentElement.setAttribute("data-skin","gold");}catch(e){}</script>
<style id="god-css">${GOD_CSS_PANEL}</style>
</head>
<body>

<!-- ================= اسپرایت آیکون‌های SVG ================= -->
<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="i-users" viewBox="0 0 24 24"><circle cx="9" cy="8" r="3.4"/><path d="M2.8 19.5c.8-3.1 3.2-4.8 6.2-4.8s5.4 1.7 6.2 4.8"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.6c2.6.1 4.5 1.5 5.2 4.1"/></symbol>
<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c1-3.6 3.9-5.6 7.5-5.6s6.5 2 7.5 5.6"/></symbol>
<symbol id="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
<symbol id="i-act" viewBox="0 0 24 24"><path d="M3 12h4l2.5-7 4.5 14 2.5-7H21"/></symbol>
<symbol id="i-up" viewBox="0 0 24 24"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></symbol>
<symbol id="i-down" viewBox="0 0 24 24"><path d="M12 5v14M5.5 12.5 12 19l6.5-6.5"/></symbol>
<symbol id="i-chart" viewBox="0 0 24 24"><path d="M5 20v-9M12 20V4M19 20v-6"/></symbol>
<symbol id="i-db" viewBox="0 0 24 24"><ellipse cx="12" cy="5.5" rx="7.5" ry="2.8"/><path d="M4.5 5.5v13c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8v-13"/><path d="M4.5 12c0 1.6 3.4 2.8 7.5 2.8s7.5-1.2 7.5-2.8"/></symbol>
<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2.5"/></symbol>
<symbol id="i-zap" viewBox="0 0 24 24"><path d="M13 2.5 4.5 13.5h6L11 21.5l8.5-11h-6z"/></symbol>
<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 2.8 4.5 5.6v5.2c0 4.6 3.1 8.3 7.5 10.4 4.4-2.1 7.5-5.8 7.5-10.4V5.6z"/></symbol>
<symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.6 2.3 3.9 5.1 3.9 8.5s-1.3 6.2-3.9 8.5c-2.6-2.3-3.9-5.1-3.9-8.5s1.3-6.2 3.9-8.5z"/></symbol>
<symbol id="i-key" viewBox="0 0 24 24"><circle cx="7.5" cy="15.5" r="3.8"/><path d="M10.2 12.8 20 3M15.5 4.8l3.6 3.6M12.4 8l2.5 2.5"/></symbol>
<symbol id="i-copy" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5.5 15h-.7A1.8 1.8 0 0 1 3 13.2V4.8A1.8 1.8 0 0 1 4.8 3h8.4A1.8 1.8 0 0 1 15 4.8v.7"/></symbol>
<symbol id="i-link" viewBox="0 0 24 24"><path d="M10 13.5a4.5 4.5 0 0 0 6.4.4l2.8-2.8a4.5 4.5 0 0 0-6.4-6.4l-1.4 1.4"/><path d="M14 10.5a4.5 4.5 0 0 0-6.4-.4l-2.8 2.8a4.5 4.5 0 0 0 6.4 6.4l1.4-1.4"/></symbol>
<symbol id="i-edit" viewBox="0 0 24 24"><path d="M4 20l4.5-1 11-11a2.12 2.12 0 0 0-3-3l-11 11z"/><path d="M13.5 6.5l3 3"/></symbol>
<symbol id="i-pause" viewBox="0 0 24 24"><path d="M9 5.5v13M15 5.5v13"/></symbol>
<symbol id="i-play" viewBox="0 0 24 24"><path d="M8 5.5v13l10-6.5z"/></symbol>
<symbol id="i-reset" viewBox="0 0 24 24"><path d="M4 4.5v5.2h5.2"/><path d="M4.6 13.8a8 8 0 1 0 1.7-7.6L4 9.7"/></symbol>
<symbol id="i-trash" viewBox="0 0 24 24"><path d="M4 6.5h16"/><path d="M8.5 6.5V4.8a1.3 1.3 0 0 1 1.3-1.3h4.4a1.3 1.3 0 0 1 1.3 1.3v1.7"/><path d="M6.5 6.5l1 13A1.5 1.5 0 0 0 9 21h6a1.5 1.5 0 0 0 1.5-1.5l1-13"/><path d="M10 10.5v6M14 10.5v6"/></symbol>
<symbol id="i-refresh" viewBox="0 0 24 24"><path d="M20 11.5A8 8 0 1 1 12 4a8 8 0 0 1 5.7 2.4L20 8.5"/><path d="M20 3.5v5h-5"/></symbol>
<symbol id="i-out" viewBox="0 0 24 24"><path d="M14 4h6v6"/><path d="M20 4 11 13"/><path d="M9 6H5.5A1.5 1.5 0 0 0 4 7.5v11A1.5 1.5 0 0 0 5.5 20h11a1.5 1.5 0 0 0 1.5-1.5V15"/></symbol>
<symbol id="i-qr" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1"/><path d="M14 14h3.2v3.2H14zM20.5 20.5h-3.4M20.5 14v3.4"/></symbol>
<symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.6h.01"/></symbol>
<symbol id="i-send" viewBox="0 0 24 24"><path d="M21 3.5 10.5 14"/><path d="M21 3.5 14.5 21l-4-7-7-4z"/></symbol>
<symbol id="i-eye" viewBox="0 0 24 24"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></symbol>
<symbol id="i-eyeoff" viewBox="0 0 24 24"><path d="M4 4l16 16"/><path d="M10.6 5.9a9.8 9.8 0 0 1 1.4-.4c6 0 9.5 6.5 9.5 6.5a17.6 17.6 0 0 1-2.4 3.2M6.6 6.9A16.6 16.6 0 0 0 2.5 12S6 18.5 12 18.5a9.4 9.4 0 0 0 4.3-1"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="M4.5 12.5l5 5L19.5 7"/></symbol>
<symbol id="i-chev" viewBox="0 0 24 24"><path d="M6 9.5l6 6 6-6"/></symbol>
<symbol id="i-x" viewBox="0 0 24 24"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></symbol>
<symbol id="i-wifi" viewBox="0 0 24 24"><path d="M3 9.5C8 4.8 16 4.8 21 9.5"/><path d="M6.5 13.5C9.9 10.6 14.1 10.6 17.5 13.5"/><path d="M10 17.2c1.2-1 2.8-1 4 0"/><circle cx="12" cy="19.6" r=".9"/></symbol>
<symbol id="i-unit" viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 9.3h16M9.3 9.3V20"/></symbol>
<symbol id="i-sim" viewBox="0 0 24 24"><path d="M6 3h8.5L20 8.5V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><rect x="8.5" y="12" width="7" height="7" rx="1.4"/><path d="M10.7 15.4h.01M13.3 15.4h.01M10.7 17.6h.01M13.3 17.6h.01"/></symbol>
<symbol id="i-fp" viewBox="0 0 24 24"><path d="M12 11.5v4.5"/><path d="M8.6 11a4.7 4.7 0 0 1 7.4-1.4c.6.6.9 1.4.9 2.3v2.3"/><path d="M5.4 9.4A8 8 0 0 1 20 12.6"/><path d="M5.1 12.8c.2 1.7.6 3.4 1.3 5"/><path d="M9 13.3c0-.7 0-1.4.1-2.1"/><path d="M15.3 20.2c.5-1.4.7-2.9.7-4.5"/></symbol>
<symbol id="i-gauge" viewBox="0 0 24 24"><path d="M4.5 19a9 9 0 1 1 15 0"/><path d="M12 14.5 15.5 9"/><circle cx="12" cy="14.5" r="1.6"/><path d="M5.5 15.5h.01M8.2 9h.01M15.8 9h.01"/></symbol>
<symbol id="i-server" viewBox="0 0 24 24"><rect x="3.5" y="4" width="17" height="6.5" rx="1.5"/><rect x="3.5" y="13.5" width="17" height="6.5" rx="1.5"/><path d="M7 7.2h.01M7 16.8h.01M17 10.5h.01"/></symbol>
<symbol id="i-bulb" viewBox="0 0 24 24"><path d="M9.5 18h5"/><path d="M10.2 21h3.6"/><path d="M12 3a6 6 0 0 1 3.6 10.8c-.7.55-1.1 1.2-1.1 2.2h-5c0-1-.4-1.65-1.1-2.2A6 6 0 0 1 12 3z"/></symbol>
<symbol id="i-pal" viewBox="0 0 24 24"><path d="M12 3a9 9 0 1 0 .4 18c1.4 0 2.2-.9 2.2-2 0-.6-.3-1.1-.6-1.5-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.2A4.3 4.3 0 0 0 21 9.9C20.6 6.1 16.7 3 12 3z"/><circle cx="7.6" cy="10.6" r="1"/><circle cx="12" cy="7.4" r="1"/><circle cx="16.4" cy="10.6" r="1"/></symbol>
<symbol id="i-cal" viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M8 3v4M16 3v4M3.5 10.5h17"/></symbol>
<symbol id="i-bot" viewBox="0 0 24 24"><rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 8V4.5M9.5 4.5h5"/><circle cx="9" cy="13" r="1.2"/><circle cx="15" cy="13" r="1.2"/><path d="M9.5 16.2h5"/><path d="M1.8 12.5v3M22.2 12.5v3"/></symbol>
<symbol id="i-plane" viewBox="0 0 24 24"><path d="M21 4 3 11.2l6 2.1L11.2 20l2.6-5.4L21 4z"/><path d="M9 13.3 21 4"/></symbol>
</defs></svg>

<!-- ================= ورود ================= -->
<div id="view-login" class="scene">
  <div class="card3d" id="login-card">
    <div class="shine"></div>
    <div class="halo"><img class="av" src="${G}" alt="GOD"></div>
    <div class="brand">GOD</div>
    <div class="brand-sub">پنل مدیریت ${_k(245)} — ورود مدیر</div>
    <div class="field" style="margin-bottom:10px"><input id="login-user" type="text" placeholder="نام کاربری" autocomplete="username" autocapitalize="off" spellcheck="false"></div>
    <div class="pwrap-lg"><input id="login-pass" type="password" placeholder="رمز عبور پنل" autocomplete="current-password"><button class="eye" id="login-eye" type="button" title="نمایش رمز"><svg class="icn"><use href="#i-eye"/></svg></button></div>
    <button class="btn" id="btn-login" style="margin-top:13px"><svg class="icn"><use href="#i-key"/></svg>ورود به پنل</button>
    <div class="err" id="login-err"></div>
    <div class="lg-chips">
      <span class="chip"><svg class="icn"><use href="#i-cal"/></svg><span data-fadate>—</span></span>
      <span class="chip"><svg class="icn"><use href="#i-clock"/></svg><span id="login-clock" dir="ltr">--:--:--</span></span>
      <span class="chip on"><span class="dot"></span>اتصال امن TLS</span>
    </div>
    <div class="lg-note"><svg class="icn"><use href="#i-shield"/></svg><span>اتصال شما از دامنه رسمی Cloudflare با رمزگذاری انجام می‌شود؛ رمز پنل را فقط در اختیار افراد مورد اعتماد قرار دهید.</span></div>
    <div class="auth-foot"><img class="av" src="${G}" alt=""><a href="${z}" target="_blank">کانال تلگرام</a><a href="https://t.me/pedy_hekmat" target="_blank" rel="noopener" style="margin-inline-start:14px" data-god-contact>ارتباط با من</a></div>
    <div class="ver-chip">GOD PANEL</div>
  </div>
</div>

<!-- ================= اپلیکیشن ================= -->
<div id="view-app" class="app hide">
  <aside>
    <div class="side-brand">
      <img class="av" src="${G}" alt="">
      <div><div class="nm">GOD</div><div class="tg">پنل مدیریت ${_k(245)}</div></div>
    </div>
    <nav class="nav">
      <button data-sec="dash" class="act"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/></svg><span class="txt">داشبورد</span></button>
      <button data-sec="users"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.4"/><path d="M2.8 19.5c.8-3.1 3.2-4.8 6.2-4.8s5.4 1.7 6.2 4.8"/><circle cx="17" cy="9" r="2.6"/><path d="M16 14.6c2.6.1 4.5 1.5 5.2 4.1"/></svg><span class="txt">کاربران</span><span class="cnt hide" id="nav-users-count">0</span></button>
      <button data-sec="add"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="10" cy="8" r="3.6"/><path d="M3.2 19.6c.9-3.2 3.4-5 6.8-5s5.9 1.8 6.8 5"/><path d="M18.5 6.5v6M15.5 9.5h6"/></svg><span class="txt">ساخت کاربر</span></button>
      <button data-sec="tools"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3.5 17.3a1.8 1.8 0 0 0 2.5 2.5l5.8-5.8a4 4 0 0 0 5.2-5.4l-2.4 2.4-2.1-.5-.5-2.1z"/></svg><span class="txt">ابزارها</span></button>
      <button data-sec="nodes"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="4" width="19" height="6.5" rx="2"/><rect x="2.5" y="13.5" width="19" height="6.5" rx="2"/><path d="M6.5 7.25h.01M6.5 16.75h.01"/></svg><span class="txt">نودها</span></button>
      <button data-sec="settings"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3.2"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.55-1H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h0a1.7 1.7 0 0 0 1-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1 1.55h0a1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v0a1.7 1.7 0 0 0 1.55 1H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1z"/></svg><span class="txt">تنظیمات</span></button>
    </nav>
    <div class="side-foot">
      <a href="${z}" target="_blank" id="side-telegram"><svg class="icn"><use href="#i-send"/></svg>کانال تلگرام</a>
      <span>GOD PANEL</span>
    </div>
  </aside>

  <main>
    <div class="topbar">
      <h1 id="page-title">داشبورد</h1>
      <div class="sp"></div>
      <span class="chip" id="kvchip"><span class="dot"></span>…</span>
      <button class="btn ghost sm" id="btn-logout">خروج</button>
    </div>

    <!-- ===== داشبورد ===== -->
    <section class="sec act" id="sec-dash">
      <div class="notice hide" id="no-kv">اتصال KV تشخیص داده نشد — ساخت کاربر و ذخیره‌سازی دائمی غیرفعال است. در تنظیمات ورکر یک فضای KV با نام <span class="kbd">KV</span> متصل کنید.</div>

      <div class="hero3d">
        <div class="card hero-in">
          <div class="hero-logo"><img class="av" src="${G}" alt="GOD"></div>
          <div style="min-width:0">
            <div class="hero-t1">ساخته شده توسط گاد</div>
            <div class="hero-t2">پنل مدیریت ${_k(245)} ${_k(246)} over WebSocket — GOD PANEL</div>
            <div class="hero-chips">
              <span class="chip on"><span class="dot"></span>پنل آنلاین است</span>
              <span class="chip"><svg class="icn"><use href="#i-cal"/></svg><span data-fadate>—</span></span>
              <span class="chip"><svg class="icn"><use href="#i-clock"/></svg><span id="dash-clock" dir="ltr">--:--:--</span></span>
              <span class="chip" id="hero-users"><svg class="icn"><use href="#i-users"/></svg>۰ کاربر</span>
              <span class="chip" id="hero-req" title="درخواست‌های امروز کلادفلر — بخش سهمیه‌ها را ببینید"><svg class="icn"><use href="#i-gauge"/></svg>…</span>
              <span class="chip" id="hero-colo" title="دیتاسنتر کلادفلر که به شما پاسخ می‌دهد — خودکار انتخاب می‌شود و بسته به اپراتور متفاوت است"><svg class="icn"><use href="#i-server"/></svg><span dir="ltr">…</span></span>
              <span class="chip" id="hero-host"><svg class="icn"><use href="#i-globe"/></svg><span dir="ltr">…</span></span>
            </div>
          </div>
        </div>
      </div>

      <div class="grid g-stats" style="margin-top:14px">
        <div class="card stat t3d hl">
          <div class="stat-top"><span class="sic"><svg class="icn"><use href="#i-users"/></svg></span><span class="lbl">کاربران ساخته‌شده</span></div>
          <div class="val" id="st-users">۰</div><div class="sub">مجموع کاربران پنل</div>
        </div>
        <div class="card stat t3d hl">
          <div class="stat-top"><span class="sic"><svg class="icn"><use href="#i-act"/></svg></span><span class="lbl">کاربران فعال</span></div>
          <div class="val" id="st-active">۰</div><div class="sub" id="st-off-sub">غیرفعال: ۰ — منقضی: ۰</div>
        </div>
        <div class="card stat t3d">
          <div class="stat-top"><span class="sic"><svg class="icn"><use href="#i-up"/></svg></span><span class="lbl">آپلود کل</span></div>
          <div class="val" id="st-up">0 B</div><div class="sub">از سمت کاربران به اینترنت</div>
        </div>
        <div class="card stat t3d">
          <div class="stat-top"><span class="sic"><svg class="icn"><use href="#i-down"/></svg></span><span class="lbl">دانلود کل</span></div>
          <div class="val" id="st-down">0 B</div><div class="sub">از اینترنت به کاربران</div>
        </div>
        <div class="card stat t3d">
          <div class="stat-top"><span class="sic"><svg class="icn"><use href="#i-chart"/></svg></span><span class="lbl">ترافیک کل</span></div>
          <div class="val" id="st-total">0 B</div><div class="sub" id="st-usage-sub">آپلود + دانلود</div>
        </div>
        <div class="card stat t3d">
          <div class="stat-top"><span class="sic"><svg class="icn"><use href="#i-db"/></svg></span><span class="lbl">سهمیه کل تعیین‌شده</span></div>
          <div class="val" id="st-quota">∞</div><div class="sub" id="st-quota-sub">مجموع حجم کاربران</div>
        </div>
      </div>

      <div class="grid g2" style="margin-top:14px">
        <div class="panel-card t3d">
          <h2><span class="hic"><svg class="icn"><use href="#i-chart"/></svg></span>بیشترین مصرف <span class="ln"></span></h2>
          <div id="dash-top"></div>
        </div>
        <div class="panel-card t3d hoverglow">
          <h2><span class="hic"><svg class="icn"><use href="#i-info"/></svg></span>وضعیت سیستم <span class="ln"></span></h2>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-zap"/></svg>موتور</span><span class="v">${_k(246)} over WS</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-info"/></svg>نسخه پنل</span><span class="v" id="si-ver">…</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-globe"/></svg>دامنه اتصال</span><span class="v" id="si-host" title="کلیک = کپی دامنه" style="cursor:pointer">—</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-db"/></svg>وضعیت KV</span><span class="v" id="si-kv">…</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-shield"/></svg>${_k(247)} پشتیبان</span><span class="v" id="si-proxy">—</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-globe"/></svg>آی‌پی‌های دلخواه</span><span class="v" id="si-addrs">—</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-gauge"/></svg>تأخیر پاسخ پنل</span><span class="v" id="si-ping">…</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-clock"/></svg>زمان سرور</span><span class="v" id="si-time">--:--:--</span></div>
          <div class="sysrow"><span class="k"><svg class="icn"><use href="#i-gauge"/></svg>بازنشانی سهمیه تا</span><span class="v" id="si-reset">--:--:--</span></div>
          <div class="sysrow" id="si-d1wrap" style="display:none"><span class="k"><svg class="icn"><use href="#i-db"/></svg>وضعیت D1</span><span class="v" id="si-d1st">…</span></div>
        </div>
      </div>

      <div class="panel-card t3d hoverglow" style="margin-top:14px">
        <h2><span class="hic"><svg class="icn"><use href="#i-gauge"/></svg></span>سهمیه‌های کلادفلر — پلن رایگان <span class="ln"></span><span class="livchip" id="q-srcchip">زنده</span></h2>
        <div class="qgrid">
          <div class="qitem">
            <div class="qh"><svg class="icn"><use href="#i-globe"/></svg><span class="qn">درخواست‌های امروز</span></div>
            <div class="qv" id="qv-req">— / —</div>
            <div class="qbar"><i id="qb-req"></i></div>
            <div class="qfoot"><span class="qst ok" id="qs-req">آزاد</span><span class="qpct ok" id="qp-req">۰٪</span></div>
            <div class="qsub">سقف پلن رایگان: ۱۰۰٬۰۰۰ درخواست در روز — پنل، ساب و اتصال‌های همه‌ی کاربران شمرده می‌شوند.</div>
          </div>
          <div class="qitem">
            <div class="qh"><svg class="icn"><use href="#i-db"/></svg><span class="qn">حجم مصرفی KV</span></div>
            <div class="qv" id="qv-kv">— / —</div>
            <div class="qbar"><i id="qb-kv"></i></div>
            <div class="qfoot"><span class="qst ok" id="qs-kv">آزاد</span><span class="qpct ok" id="qp-kv">۰٪</span></div>
            <div class="qsub" id="qs2-kv">حجم واقعی مقادیر ذخیره‌شده در KV پنل — سقف مجاز پلن: ۱ گیگابایت.</div>
          </div>
          <div class="qitem">
            <div class="qh"><svg class="icn"><use href="#i-edit"/></svg><span class="qn">نوشتن KV امروز</span></div>
            <div class="qv" id="qv-wr">— / —</div>
            <div class="qbar"><i id="qb-wr"></i></div>
            <div class="qfoot"><span class="qst ok" id="qs-wr">آزاد</span><span class="qpct ok" id="qp-wr">۰٪</span></div>
            <div class="qsub">سقف: ۱٬۰۰۰ نوشتن در روز — ساخت کاربر، ذخیره تنظیمات و ثبت مصرف.</div>
          </div>
          <div class="qitem">
            <div class="qh"><svg class="icn"><use href="#i-eye"/></svg><span class="qn">خواندن KV امروز</span></div>
            <div class="qv" id="qv-rd">— / —</div>
            <div class="qbar"><i id="qb-rd"></i></div>
            <div class="qfoot"><span class="qst ok" id="qs-rd">آزاد</span><span class="qpct ok" id="qp-rd">۰٪</span></div>
            <div class="qsub">سقف: ۱۰۰٬۰۰۰ خواندن در روز — نمایش لیست کاربران و صفحه‌ی اشتراک.</div>
          </div>
          <div class="qitem">
            <div class="qh"><svg class="icn"><use href="#i-db"/></svg><span class="qn">نوشتن D1 امروز</span></div>
            <div class="qv" id="qv-d1w">— / —</div>
            <div class="qbar"><i id="qb-d1w"></i></div>
            <div class="qfoot"><span class="qst ok" id="qs-d1w">آزاد</span><span class="qpct ok" id="qp-d1w">۰٪</span></div>
            <div class="qsub">سقف: ۱۰۰٬۰۰۰ ردیف در روز — ریست ۰۰:۰۰ UTC (۰۳:۳۰ تهران).</div>
          </div>
          <div class="qitem">
            <div class="qh"><svg class="icn"><use href="#i-eye"/></svg><span class="qn">خواندن D1 امروز</span></div>
            <div class="qv" id="qv-d1r">— / —</div>
            <div class="qbar"><i id="qb-d1r"></i></div>
            <div class="qfoot"><span class="qst ok" id="qs-d1r">آزاد</span><span class="qpct ok" id="qp-d1r">۰٪</span></div>
            <div class="qsub">سقف: ۵٬۰۰۰٬۰۰۰ ردیف در روز — حجم تجمعی: <b id="qv-d1t">—</b></div>
          </div>
        </div>
        <div class="qbanner" id="q-banner" style="display:none"></div>
        <div style="margin-top:14px">
          <div style="font-size:12px;color:var(--mut);display:flex;align-items:center;gap:7px;font-weight:700"><svg class="icn"><use href="#i-chart"/></svg>روند درخواست‌های ۷ روز اخیر</div>
          <div class="qhist" id="q-hist"></div>
        </div>
        <div class="qmeta">
          <span><svg class="icn"><use href="#i-clock"/></svg> بازنشانی سهمیه تا <b id="q-reset-in">--:--:--</b></span>
          <span id="q-scan">…</span>
          <span class="mut" id="q-srcnote">شمارش شامل ترافیک خود پنل هم می‌شود — اعداد تقریبی و زنده‌اند</span>
        </div>
      </div>

      <div class="grid g2" style="margin-top:14px">
        <div class="panel-card t3d hoverglow">
          <h2><span class="hic"><svg class="icn"><use href="#i-user"/></svg></span>کاربران تازه <span class="ln"></span></h2>
          <div id="dash-recent"></div>
        </div>
        <div class="panel-card t3d hoverglow">
          <h2><span class="hic"><svg class="icn"><use href="#i-key"/></svg></span>راهنمای سریع اتصال <span class="ln"></span></h2>
          <div class="step"><span class="sn">۱</span><span class="st-x">در بخش <b>ساخت کاربر</b> یک کاربر با حجم و مدت اعتبار بسازید.</span></div>
          <div class="step"><span class="sn">۲</span><span class="st-x">روی آیکون <b>QR</b> بزنید و لینک اشتراک اختصاصی را کپی کنید.</span></div>
          <div class="step"><span class="sn">۳</span><span class="st-x">در نرم‌افزار (${_k(248)}، ${_k(249)}، ${_k(250)}…) اشتراک را <b>ایمپورت</b> کنید.</span></div>
          <div class="step"><span class="sn">۴</span><span class="st-x">یک بار <b>به‌روزرسانی اشتراک</b> بزنید و وصل شوید.</span></div>
          <div class="gstrow">
            <div class="gst"><div class="g1">پروتکل</div><div class="g2v">${_k(246)}</div></div>
            <div class="gst"><div class="g1">شبکه</div><div class="g2v">WebSocket</div></div>
            <div class="gst"><div class="g1">امنیت</div><div class="g2v hl">TLS</div></div>
          </div>
        </div>
      </div>

    </section>

    <!-- ===== کاربران ===== -->
    <section class="sec" id="sec-users">
      <div class="sechd">
        <input class="inp-sm" id="user-search" placeholder="جستجوی کاربر…">
        <div class="sp"></div>
        <button class="btn sm" id="u-add"><svg class="icn"><use href="#i-plus"/></svg>کاربر جدید</button>
        <button class="btn ghost sm" id="u-refresh"><svg class="icn"><use href="#i-refresh"/></svg>به‌روزرسانی</button>
      </div>
      <div class="tblwrap">
        <table>
          <thead><tr><th>کاربر</th><th>وضعیت</th><th>متصل</th><th>حجم مصرفی / سهمیه</th><th>انقضا</th><th>سرعت</th><th>پورت‌ها</th><th>عملیات</th></tr></thead>
          <tbody id="users-body"></tbody>
        </table>
      </div>
    </section>

    <!-- ===== ساخت کاربر (فرم گروه‌بندی‌شده + پیش‌نمایش زنده) ===== -->
    <section class="sec" id="sec-add">
      <div class="panel-card" style="max-width:880px">
        <h2><span class="hic"><svg class="icn"><use href="#i-plus"/></svg></span>ساخت کاربر جدید <span class="ln"></span></h2>

        <div class="fgrp">
          <div class="fgtitle"><span class="fnum">۱</span><svg class="icn"><use href="#i-user"/></svg>مشخصات کاربر</div>
          <div class="frow f2">
            <div><label>نام کاربری (لاتین، ۲ تا ۲۴ کاراکتر)</label><input id="nu-name" placeholder="مثلاً: ali1" dir="ltr"></div>
            <div><label>یادداشت (اختیاری)</label><input id="nu-note" placeholder="مثلاً: مخصوص گوشی علی"></div>
          </div>
        </div>

        <div class="fgrp" id="nu-node-grp" style="display:none"><div class="fgtitle">ورکر (نود)</div><div class="frow"><div><label>این کاربر به کدام ورکر وصل شود؟</label><select id="nu-node"></select></div></div></div><div class="fgrp">
          <div class="fgtitle"><span class="fnum">۲</span><svg class="icn"><use href="#i-sim"/></svg>اپراتور و اثر انگشت TLS</div>
          <div class="frow f2">
            <div>
              <label>سیم‌کارت / اپراتور (اختیاری)</label>
              <div class="pkfield" id="nu-op"></div>
            </div>
            <div>
              <label>اثر انگشت TLS (فینگرپرینت)</label>
              <div class="pkfield" id="nu-fp"></div>
            </div>
          </div>
          <div class="frow" style="margin-top:12px"><label class="chk"><input type="checkbox" id="nu-frag"> ${_k(251)} TLS — در لینک کاربر ثبت می‌شود و کلاینت خودکار اعمال می‌کند</label></div><div class="lg">اپراتور به‌عنوان <b>برچسب</b> روی کاربر ثبت می‌شود (در جدول، تگ ${_k(245)}‌ها و صفحه اشتراک دیده می‌شود). اثر انگشت TLS هم مثل پنل‌های حرفه‌ای انتخاب می‌شود — کروم، فایرفاکس، سافاری، iOS، اندروید، اج یا تصادفی — و در لینک‌ها با پارامتر <b>fp</b> اعمال می‌شود. اتصال همیشه از دامنه خودِ کلادفلر انجام می‌گیرد.</div>
        </div>

        <div class="fgrp">
          <div class="fgtitle"><span class="fnum">۳</span><svg class="icn"><use href="#i-db"/></svg>حجم و مدت اعتبار</div>
          <div class="frow f2">
            <div>
              <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="nu-unlimited"> حجم نامحدود</label>
              <div style="display:flex;gap:8px"><input id="nu-quota" type="number" min="0" step="any" placeholder="حجم" dir="ltr"><div class="pkfield" id="nu-unit" style="max-width:148px;flex-shrink:0"></div></div>
            </div>
            <div>
              <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="nu-noexpiry"> بدون انقضا</label>
              <div style="display:flex;gap:8px">
                <input id="nu-days" type="number" min="0" placeholder="روز" dir="ltr">
                <input id="nu-hours" type="number" min="0" placeholder="ساعت" dir="ltr">
                <input id="nu-mins" type="number" min="0" placeholder="دقیقه" dir="ltr">
              </div>
            </div>
            <div>
              <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="nu-hold"> شروع انقضا از اولین اتصال</label>
              <div style="display:flex;gap:8px">
                <input id="nu-hold-days" type="number" min="0" placeholder="روز" dir="ltr" disabled>
                <input id="nu-hold-hours" type="number" min="0" placeholder="ساعت" dir="ltr" disabled>
                <input id="nu-hold-mins" type="number" min="0" placeholder="دقیقه" dir="ltr" disabled>
              </div>
            </div>
          </div>
        </div>

        <div class="fgrp">
          <div class="fgtitle"><span class="fnum">۴</span><svg class="icn"><use href="#i-zap"/></svg>سرعت، پورت‌ها و تعداد افراد</div>
          <div class="frow f3">
            <div>
              <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="nu-nospeed" checked> سرعت نامحدود</label>
              <input id="nu-speed" type="number" min="0" step="any" placeholder="محدودیت سرعت (مگابیت بر ثانیه)" disabled dir="ltr">
            </div>
            <div>
              <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="nu-allports" checked> همه پورت‌ها</label>
              <div class="pgrid" id="nu-ports"></div>
            </div>
            <div>
              <label>حداکثر اتصال همزمان (تعداد افراد)</label>
              <input id="nu-maxconn" type="number" min="1" max="50" value="10" dir="ltr" title="چند نفر می‌توانند همزمان با این ${_k(245)} وصل باشند">
            </div>
          </div>
          <div class="lg">راهنما: حجم = سقف مصرف کل (آپلود + دانلود). انقضا = مهلت استفاده. سرعت به‌ازای هر کاربر اعمال می‌شود. «تعداد افراد» یعنی حداکثر چند نفر (بر اساس IP یکتا) همزمان با این ${_k(245)} مجازند — هر نفر ممکن است چندین اتصال همزمان باز کند و شمارش دقیقاً بر پایه‌ی نفر است، نه تعداد اتصال. تعداد متصلینِ لحظه‌ای در جدول کاربران و صفحه اشتراک نمایش داده می‌شود. اگر پورت‌های خاصی انتخاب شوند، اتصال فقط از همان پورت‌ها پذیرفته می‌شود.</div>
        </div>

        <div class="nu-preview">
          <div class="nvp-title"><svg class="icn"><use href="#i-info"/></svg>پیش‌نمایش زنده کاربر</div>
          <div class="nvp-grid" id="nu-preview-grid"></div>
        </div>

        <div class="err" id="nu-err"></div>
        <div class="mfoot">
          <button class="btn" id="btn-nu-create" style="min-width:170px"><svg class="icn"><use href="#i-plus"/></svg><span>ساخت کاربر</span></button>
          <button class="btn ghost" id="btn-nu-reset"><svg class="icn"><use href="#i-reset"/></svg>خالی کردن فرم</button>
        </div>
      </div>
    </section>

    <!-- ===== تنظیمات پنل ===== -->
    <section class="sec" id="sec-tools">
  <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(300px,1fr))">
<div class="panel-card t3d">
          <h2><span class="hic"><svg class="icn"><use href="#i-bot"/></svg></span>ربات تلگرام پنل <span class="ln"></span><span class="stt-b off" id="tgbot-badge">قطع</span></h2>
          <div class="note" style="margin-bottom:12px">با توکنی که از <span class="kbd">@BotFather</span> گرفتید، ربات را به پنل وصل کنید — وضعیت پنل، تعداد متصلین و لینک اشتراک کاربران از داخل تلگرام در دسترس شماست.</div>
          <div class="pwrap-lg" style="position:relative">
            <input id="tgbot-token" type="password" placeholder="123456789:AAHxxx… (کپی کامل از @BotFather)" dir="ltr" style="padding-left:46px">
            <button class="eye" id="tgbot-eye" type="button" title="نمایش توکن"><svg class="icn"><use href="#i-eye"/></svg></button>
          </div>
          <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
            <button class="btn sm" id="btn-tgbot-connect"><svg class="icn"><use href="#i-zap"/></svg>اتصال ربات</button>
            <button class="btn ghost sm" id="btn-tgbot-disconnect"><svg class="icn"><use href="#i-reset"/></svg>قطع اتصال</button>
            <button class="btn ghost sm" id="btn-tgbot-resetadmin">تغییر ادمین</button>
          </div>
          <div class="bot-status" id="tgbot-status" style="margin-top:13px">
            <div><span class="k">وضعیت</span><span class="v" id="tgb-state">متصل نیست</span></div>
            <div><span class="k">ربات</span><span class="v" id="tgb-user" dir="ltr">—</span></div>
            <div><span class="k">ادمین</span><span class="v" id="tgb-admin" dir="ltr">—</span></div>
            <div><span class="k">Webhook</span><span class="v" id="tgb-hook" dir="ltr">—</span></div>
          </div>
          <div class="err" id="tgbot-err"></div>
          <div class="note" style="margin-top:11px">بعد از اتصال، در تلگرام به ربات <b>/start</b> بزنید — اولین نفری که پیام بدهد ادمین ربات می‌شود (از دکمه «تغییر ادمین» قابل ریست است). دستورها: /status وضعیت پنل — /config &lt;نام&gt; لینک اشتراک کاربر — /announce اعلان — /maint تعمیر — /backup بکاپ کامل.</div>
        </div>
        
    ${_k(253)}
    <div class="panel-card">
      <h2>ظاهر پنل <span class="ln"></span></h2>
      <div class="note">یکی از دو تم را انتخاب کن (روی همین مرورگر ذخیره می‌شود).</div>
      <div class="row"><button class="btn ghost" id="sk-purple">بنفش · مشکی · طلایی</button><button class="btn ghost" id="sk-gold">مشکی · طلایی</button></div>
    </div>
    <div class="panel-card">
      <h2>قطع و وصل اضطراری <span class="ln"></span></h2>
      <div class="note">«قطع اضطراری» همه‌ی کاربران فعال را غیرفعال می‌کند و «وصل همه» وضعیت قبلی را برمی‌گرداند.</div>
      <div class="row"><button class="btn danger" id="tl-kill">قطع اضطراری</button><button class="btn" id="tl-revive">وصل همه</button></div>
      <div class="tl-out" id="tl-kill-out"></div>
    </div>
    <div class="panel-card">
      <h2>اعلان و حالت تعمیر <span class="ln"></span></h2>
      <div class="note">متن، بالای پنل و صفحه‌ی اشتراک کاربران نمایش داده می‌شود.</div>
      <textarea id="tl-text" rows="3" placeholder="متن اعلان یا پیام تعمیر…"></textarea>
      <div class="row"><button class="btn" id="tl-an-set">ثبت اعلان</button><button class="btn" id="tl-mt-set">ثبت حالت تعمیر</button><button class="btn" id="tl-an-clear">پاک کردن</button></div>
      <div class="tl-out" id="tl-an-state"></div>
    </div>
    <div class="panel-card">
      <h2>بکاپ و بازیابی کامل <span class="ln"></span></h2>
      <div class="note">بکاپ ۱۰۰٪: همه‌ی کاربران، مصرف زنده (شامل کاربران نود)، تنظیمات، ادمین، نودها، ${_k(251)} و وضعیت پنل در یک فایل JSON — و اگر ربات تلگرام تنظیم باشد، یک نسخه هم به تلگرام می‌رود. «بازیابی» همه‌چیز را دقیقاً به لحظه‌ی بکاپ برمی‌گرداند.</div>
      <div class="row"><button class="btn" id="tl-backup">دانلود بکاپ کامل</button></div>
      <div class="row"><input type="file" id="tl-restore-file" accept=".json,application/json" style="flex:1;min-width:160px;font-size:12px"><button class="btn danger" id="tl-restore">بازیابی بکاپ</button></div>
      <div class="tl-out" id="tl-backup-out"></div>
    </div>
    <div class="panel-card">
      <h2>تست لینک اشتراک <span class="ln"></span></h2>
      <div class="note">لینک اشتراک یا توکن کاربر را بگذارید تا وضعیتش بررسی شود.</div>
      <input type="text" id="tl-sub" placeholder="https://…/sub?token=…" dir="ltr">
      <div class="row"><button class="btn" id="tl-diag">بررسی</button></div>
      <div class="tl-out" id="tl-diag-out"></div>
    </div>
  </div>
</section>

    <!-- ===== نودها ===== -->
    <section class="sec" id="sec-nodes">
      <div class="panel-card">
        <h2><span class="hic"><svg class="icn"><use href="#i-db"/></svg></span>مدیریت نودها <span class="ln"></span></h2>
        <div class="note">هر نود یک ورکر روی حساب کلودفلر دیگر است. کاربرِ اختصاص‌یافته به نود مستقیم به آن وصل می‌شود و ترافیکش از سهمیه‌ی پنل اصلی کم نمی‌شود (فقط خواندن لینک اشتراک از پنل اصلی انجام می‌شود).</div>
        <div id="nd-list"></div>
        <div class="row"><input type="text" id="nd-name" placeholder="نام نود (مثلاً نود ۱)" style="flex:1;min-width:140px"><input type="text" id="nd-host" dir="ltr" placeholder="node1.example.workers.dev" style="flex:2;min-width:200px"></div>
        <div class="row"><input type="text" id="nd-secret" dir="ltr" placeholder="رمز نود (NODE_SECRET، حداقل ۱۶ کاراکتر)" style="flex:1"></div>
        <div class="row"><button class="btn" id="nd-add">افزودن نود</button><button class="btn" id="nd-sync">همگام‌سازی و دریافت مصرف</button></div>
        <div class="tl-out" id="nd-out"></div>
        <div class="note" style="margin-top:14px"><b>تخصیص کاربران</b> — هر کاربر به کدام ورکر وصل باشد:</div>
        <div id="nd-users"></div>
        <div class="note" style="margin-top:12px"><b>انتقال گروهی</b> — همه‌ی کاربران یک‌جا به نود انتخابی یا پنل اصلی منتقل شوند:</div>
        <div class="row"><select id="nd-move-node" style="flex:1;min-width:140px"></select><button class="btn" id="nd-move-all">انتقال همه</button></div>
      </div>
      <div class="panel-card" style="margin-top:14px">
        <h2><span class="hic"><svg class="icn"><use href="#i-gauge"/></svg></span>آمار و وضعیت نودها <span class="ln"></span></h2>
        <div class="note">برای هر نود یک جدول جدا: سهمیه‌های روزانه به همان سبک سهمیه‌های کلادفلر + وضعیت اتصال. با «همگام‌سازی و دریافت مصرف» به‌روز می‌شود.</div>
        <div id="nd-stats"></div>
      </div>
    </section>

    <section class="sec" id="sec-settings">
      <div class="locknote">
        <svg class="icn"><use href="#i-shield"/></svg>
        <span>پارت‌های فنی پنل (پورت‌ها، کانال تلگرام و توکن اشتراک) <b>قفل</b> شده‌اند و فقط نمایش داده می‌شوند. موارد قابل تغییر: <b>رمز پنل</b>، <b>${_k(244)}‌ها</b> و <b>آی‌پی‌های دلخواه</b>.</span>
      </div>
      <div class="grid" style="grid-template-columns:repeat(auto-fit,minmax(330px,1fr))">
        <div class="panel-card t3d">
          <h2><span class="hic"><svg class="icn"><use href="#i-key"/></svg></span>تغییر رمز پنل <span class="ln"></span></h2>
          <label>رمز جدید (حداقل ۵ کاراکتر)</label>
          <div class="pwrap-lg" style="display:flex;gap:8px;align-items:stretch">
            <div style="position:relative;flex:1">
              <input id="set-newpass" type="password" placeholder="رمز جدید" style="padding-left:46px">
              <button class="eye" id="set-eye" type="button" title="نمایش رمز"><svg class="icn"><use href="#i-eye"/></svg></button>
            </div>
            <button class="btn sm" id="btn-set-pass">ثبت رمز</button>
          </div>
          <div class="err" id="set-err"></div>
          <label style="margin-top:14px;display:block">نام کاربری ورود</label><div style="display:flex;gap:8px;align-items:stretch"><input id="set-newuser" type="text" placeholder="نام کاربری جدید" autocapitalize="off" style="flex:1"><button class="btn sm" id="btn-set-user">ثبت</button></div><div class="err" id="set-user-msg"></div><div class="note" style="margin-top:14px">ارتباط با سازنده: <a href="https://t.me/pedy_hekmat" target="_blank" rel="noopener" data-god-contact-handle>@pedy_hekmat</a></div>
        </div>
        <div class="panel-card t3d">
          <h2><span class="hic"><svg class="icn"><use href="#i-globe"/></svg></span>پورت‌ها <span class="ln"></span><span class="lockchip">قفل</span></h2>
          <label>پورت‌های TLS</label><div class="pgrid" id="ro-tlsports" style="margin-bottom:11px"></div>
          <label>پورت‌های بدون TLS</label><div class="pgrid" id="ro-plainports"></div>
        </div>
        <div class="panel-card t3d">
          <h2><span class="hic"><svg class="icn"><use href="#i-shield"/></svg></span>${_k(244)}‌ها و آی‌پی‌ها <span class="ln"></span></h2>
          <label>${_k(247)} ها — برای بازکردن سایت‌هایی که پشت کلادفلرند (۴ مورد اول لیست = کانفیگ‌های خروجی، به ترتیب)</label>
          <div id="ed-${_k(39)}" style="margin-bottom:9px"></div>
          <div style="display:flex;gap:8px;align-items:center">
            <input id="add-${_k(160)}" placeholder="host یا host:port" dir="ltr" style="max-width:220px">
            <button class="btn ghost sm" id="btn-add-${_k(160)}">افزودن</button>
          </div>
          <div style="display:flex;gap:8px;align-items:center;margin-top:9px">
            <button class="btn sm" id="btn-save-${_k(39)}">ذخیره ${_k(244)}‌ها</button>
            <button class="btn ghost sm" id="btn-test-${_k(39)}">تست سلامت</button>
            <span class="mut" id="savep-msg"></span>
          </div>
          <div class="mut" id="test-${_k(39)}" style="margin-top:9px;white-space:pre-wrap;font-size:12px;line-height:1.9"></div>
          <div style="margin-top:16px;padding-top:13px;border-top:1px dashed var(--line)">
            <label style="display:flex;align-items:center;gap:7px"><svg class="icn" style="width:15px;height:15px;color:var(--accHi)"><use href="#i-zap"/></svg>مخزن آی‌پی‌های پرسرعت — <span id="rp-count">۱۰</span> آی‌پی آماده <span id="rp-cc" class="mut" style="margin-inline-start:6px">کشور خروجی غالب: هلند 🇳🇱</span></label>
            <div class="lg" style="margin-top:4px">هر آی‌پی با یک ضربه به پنل اضافه می‌شود؛ دکمه «تست» زمان اتصال واقعی را از سرور پنل اندازه می‌گیرد. سرورهای هلند با relay واقعی SNI تأیید شده‌اند (خروجی cf-ray=AMS) و روی اجرای تازه‌ی پنل، ۴ آی‌پی هلند + ۲ پشتیبان به‌صورت خودکار ثبت می‌شوند.</div>
            <div class="rpgrid" id="proxyrepo"></div>
            <div style="display:flex;gap:8px;align-items:center;margin-top:10px;flex-wrap:wrap">
              <button class="btn ghost sm" id="btn-repo-testall"><svg class="icn"><use href="#i-zap"/></svg>تست همه</button>
              <button class="btn ghost sm" id="btn-repo-addall"><svg class="icn"><use href="#i-plus"/></svg>افزودن همه</button>
              <span class="mut" id="repo-msg"></span>
            </div>
          </div>
          <label style="margin-top:14px;display:block">آی‌پی‌های دلخواه — هر آی‌پی یک لینک اضافه در اشتراک می‌سازد</label>
          <div id="ed-addresses" style="margin-bottom:9px"></div>
          <div style="display:flex;gap:8px;align-items:center">
            <input id="add-address" placeholder="آی‌پی یا دامنه" dir="ltr" style="max-width:220px">
            <button class="btn ghost sm" id="btn-add-address">افزودن</button>
          </div>
          <div style="display:flex;gap:8px;align-items:center;margin-top:9px">
            <button class="btn sm" id="btn-save-addresses">ذخیره آی‌پی‌ها</button>
            <span class="mut" id="savea-msg"></span>
          </div>
          <label style="margin-top:14px;display:block">تست اتصال</label>
          <div style="display:flex;gap:8px;align-items:center">
            <input id="set-testip" placeholder="تست ${_k(247)} (host:port)" dir="ltr" style="max-width:210px">
            <button class="btn ghost sm" id="btn-test">تست اتصال</button>
            <span class="mut" id="test-result"></span>
          </div>
        </div>
        <div class="panel-card t3d">
          <h2><span class="hic"><svg class="icn"><use href="#i-send"/></svg></span>کانال تلگرام <span class="ln"></span><span class="lockchip">قفل</span></h2>
          <div class="tgcard" style="margin-top:4px">
            <span class="tgi"><svg class="icn"><use href="#i-send"/></svg></span>
            <div>
              <div style="font-weight:800;font-size:13.5px">کانال پشتیبانی</div>
              <a id="ro-telegram" href="${z}" target="_blank" dir="ltr" style="font-size:12px">${z}</a>
            </div>
          </div>
          <div class="note" style="margin-top:12px">این لینک در صفحه ورود، داشبورد و صفحه اشتراک نمایش داده می‌شود و از تنظیمات قابل تغییر نیست.</div>
        </div>
        <div class="panel-card t3d">
          <h2><span class="hic"><svg class="icn"><use href="#i-link"/></svg></span>اشتراک مدیر <span class="ln"></span></h2>
          <label>لینک اشتراک کل (همه کاربران)</label>
          <div class="linkbox"><code id="set-suburl"></code><span class="cp" id="cp-suball"><svg class="icn"><use href="#i-copy"/></svg>کپی</span></div>
          <div class="note" style="margin-top:11px">این لینک را فقط برای خودتان نگه دارید؛ شامل ${_k(245)} همه کاربران فعال است.</div>
        </div>
        <div class="panel-card t3d">
          <h2><span class="hic"><svg class="icn"><use href="#i-info"/></svg></span>درباره پنل <span class="ln"></span></h2>
          <div class="sysrow"><span class="k">نام پنل</span><span class="v">GOD</span></div>
          <div class="sysrow"><span class="k">نسخه</span><span class="v">${N}</span></div>
          <div class="sysrow"><span class="k">موتور</span><span class="v">${_k(246)} over WebSocket</span></div>
          <div class="sysrow"><span class="k">اجرا روی</span><span class="v">Cloudflare Workers</span></div>
          <div class="sysrow"><span class="k">سهمیه درخواست روزانه</span><span class="v">۱۰۰٬۰۰۰</span></div>
          <div class="sysrow"><span class="k">سهمیه حجم KV</span><span class="v">۱ گیگابایت</span></div>
          <div class="sysrow"><span class="k">درخواست‌های امروز</span><span class="v" id="ab-req">…</span></div>
          <div class="sysrow"><span class="k">دیتاسنتر</span><span class="v" id="ab-colo">—</span></div>
          <div class="sysrow"><span class="k">مسیرهای مستقیم IP</span><span class="v" id="ab-entries">—</span></div>
          <div class="sysrow"><span class="k">تأخیر پاسخ پنل</span><span class="v" id="ab-ping">—</span></div>
          <div class="lg">راهنمای کشور و پینگ: کلادفلر خودکار و نزدیک‌ترین دیتاسنتر را به شما اختصاص می‌دهد (بسته به اپراتور، معمولاً هنگ‌کنگ یا اروپا). روی Cloudflare Workers امکان ثابت‌کردن کشور دیتاسنتر (مثلاً هلند) وجود ندارد — این محدودیت خودِ کلادفلر است، نه پنل. پینگ نمایش‌داده‌شده «بهترین از ۳ اندازه‌گیری» است تا نوسان شبکه عددها را خراب نکند؛ کیفیت اتصال کاربرانتان به اپراتور و مسیر بین‌الملل آن‌ها بستگی دارد.</div>
        </div>
      </div>
    </section>
  </main>
</div>

<!-- ================= مودال لینک‌ها ================= -->
<div class="mask hide" id="m-links">
  <div class="modal">
    <h3>${_k(245)}‌های <span id="ml-title" style="color:#7db4ff"></span></h3>
    <label>لینک اشتراک اختصاصی این کاربر (برای نرم‌افزارهای ${_k(254)})</label>
    <div class="linkbox"><code id="ml-sub" dir="ltr"></code><span class="cp" id="cp-sub"><svg class="icn"><use href="#i-copy"/></svg>کپی</span></div>
    <label style="margin-top:6px">UUID کاربر</label>
    <div class="linkbox"><code id="ml-uuid" dir="ltr"></code><span class="cp" id="cp-uuid"><svg class="icn"><use href="#i-copy"/></svg>کپی</span></div>
    <div style="display:flex;gap:8px;margin:9px 0 13px;flex-wrap:wrap">
      <a class="btn ghost sm" id="ml-web" target="_blank"><svg class="icn"><use href="#i-out"/></svg>صفحه اشتراک</a>
      <button class="btn ghost sm" id="ml-copyall"><svg class="icn"><use href="#i-copy"/></svg>کپی همه لینک‌ها</button>
      <button class="btn ghost sm" id="ml-subqr"><svg class="icn"><use href="#i-qr"/></svg>QR اشتراک</button>
    </div>
    <div id="ml-list"></div>
    <div class="qrwrap hide" id="ml-qr"></div>
    <div class="mfoot"><button class="btn ghost" id="ml-close">بستن</button></div>
  </div>
</div>

<!-- ================= مودال ویرایش ================= -->
<div class="mask hide" id="m-edit">
  <div class="modal">
    <h3>ویرایش کاربر <span id="ed-name" style="color:#7db4ff"></span></h3>

    <div class="fgrp">
      <div class="fgtitle"><span class="fnum">۱</span><svg class="icn"><use href="#i-user"/></svg>مشخصات کاربر</div>
      <div class="frow f2">
        <div><label>نام کاربری</label><input id="ed-name-inp" dir="ltr" disabled></div>
        <div><label>یادداشت (اختیاری)</label><input id="ed-note" placeholder="مثلاً: مخصوص گوشی علی"></div>
      </div>
    </div>

    <div class="fgrp" id="ed-node-grp" style="display:none"><div class="fgtitle">ورکر (نود)</div><div class="frow"><div><label>این کاربر به کدام ورکر وصل باشد؟</label><select id="ed-node" dir="ltr" style="width:100%"></select></div></div></div>

    <div class="fgrp">
      <div class="fgtitle"><span class="fnum">۲</span><svg class="icn"><use href="#i-sim"/></svg>اپراتور و اثر انگشت TLS</div>
      <div class="frow f2">
        <div>
          <label>سیم‌کارت / اپراتور (اختیاری)</label>
          <div class="pkfield" id="ed-op"></div>
        </div>
        <div>
          <label>اثر انگشت TLS (فینگرپرینت)</label>
          <div class="pkfield" id="ed-fp"></div>
        </div>
      </div>
      <div class="frow" style="margin-top:12px"><label class="chk"><input type="checkbox" id="ed-frag"> ${_k(251)} TLS — در لینک کاربر ثبت می‌شود و کلاینت خودکار اعمال می‌کند</label></div><div class="lg">اپراتور به‌عنوان <b>برچسب</b> روی کاربر ثبت می‌شود (در جدول، تگ ${_k(245)}‌ها و صفحه اشتراک دیده می‌شود). اثر انگشت TLS هم مثل پنل‌های حرفه‌ای انتخاب می‌شود — کروم، فایرفاکس، سافاری، iOS، اندروید، اج یا تصادفی — و در لینک‌ها با پارامتر <b>fp</b> اعمال می‌شود. اتصال همیشه از دامنه خودِ کلادفلر انجام می‌گیرد.</div>
    </div>

    <div class="fgrp">
      <div class="fgtitle"><span class="fnum">۳</span><svg class="icn"><use href="#i-db"/></svg>حجم و مدت اعتبار</div>
      <div class="frow f2">
        <div>
          <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="ed-unlimited"> حجم نامحدود</label>
          <div style="display:flex;gap:8px"><input id="ed-quota" type="number" min="0" step="any" placeholder="حجم" dir="ltr"><div class="pkfield" id="ed-unit" style="max-width:148px;flex-shrink:0"></div></div>
        </div>
        <div>
          <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="ed-noexpiry"> بدون انقضا</label>
          <div style="display:flex;gap:8px">
            <input id="ed-days" type="number" min="0" placeholder="روز" dir="ltr">
            <input id="ed-hours" type="number" min="0" placeholder="ساعت" dir="ltr">
            <input id="ed-mins" type="number" min="0" placeholder="دقیقه" dir="ltr">
          </div>
        </div>
        <div>
          <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="ed-hold"> شروع انقضا از اولین اتصال</label>
          <div style="display:flex;gap:8px">
            <input id="ed-hold-days" type="number" min="0" placeholder="روز" dir="ltr" disabled>
            <input id="ed-hold-hours" type="number" min="0" placeholder="ساعت" dir="ltr" disabled>
            <input id="ed-hold-mins" type="number" min="0" placeholder="دقیقه" dir="ltr" disabled>
          </div>
        </div>
      </div>
    </div>

    <div class="fgrp">
      <div class="fgtitle"><span class="fnum">۴</span><svg class="icn"><use href="#i-zap"/></svg>سرعت، پورت‌ها و تعداد افراد</div>
      <div class="frow f3">
        <div>
          <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="ed-nospeed"> سرعت نامحدود</label>
          <input id="ed-speed" type="number" min="0" step="any" placeholder="محدودیت سرعت (مگابیت بر ثانیه)" dir="ltr">
        </div>
        <div>
          <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="ed-allports"> همه پورت‌ها</label>
          <div class="pgrid" id="ed-ports"></div>
        </div>
        <div>
          <label class="chk" style="margin-bottom:7px"><input type="checkbox" id="ed-enabled"> کاربر فعال باشد</label>
          <label>حداکثر اتصال همزمان (تعداد افراد)</label>
          <input id="ed-maxconn" type="number" min="1" max="50" value="10" dir="ltr" title="چند نفر می‌توانند همزمان با این ${_k(245)} وصل باشند">
        </div>
      </div>
      <div class="lg">راهنما: حجم = سقف مصرف کل (آپلود + دانلود). انقضا = مهلت استفاده. سرعت به‌ازای هر کاربر اعمال می‌شود. «تعداد افراد» یعنی حداکثر چند نفر (بر اساس IP یکتا) همزمان با این ${_k(245)} مجازند — هر نفر ممکن است چندین اتصال همزمان باز کند و شمارش دقیقاً بر پایه‌ی نفر است، نه تعداد اتصال. تعداد متصلینِ لحظه‌ای در جدول کاربران و صفحه اشتراک نمایش داده می‌شود. اگر پورت‌های خاصی انتخاب شوند، اتصال فقط از همان پورت‌ها پذیرفته می‌شود.</div>
    </div>

    <div class="err" id="ed-err"></div>
    <div class="mfoot"><button class="btn" id="btn-ed-save"><svg class="icn"><use href="#i-check"/></svg>ذخیره تغییرات</button><button class="btn ghost" id="ed-close">انصراف</button></div>
  </div>
</div>

<!-- ================= مودال تأیید ================= -->
<div class="mask hide" id="m-confirm">
  <div class="modal" style="width:430px">
    <h3>تأیید عملیات</h3>
    <div class="note" id="mc-text"></div>
    <div class="mfoot"><button class="btn danger" id="mc-yes">بله، انجام بده</button><button class="btn ghost" id="mc-no">انصراف</button></div>
  </div>
</div>

<!-- ================= انتخابگر سفارشی (شیت) ================= -->
<div class="pks-mask" id="pks-mask"><div class="pks" id="pks-box"></div></div>

<div id="toast" class="hide"></div>

<script>${QR_LIB}

// multibyte support
!function() {

  qrcode.stringToBytesFuncs['UTF-8'] = function(s) {
    // http://stackoverflow.com/questions/18729405/how-to-convert-utf8-string-to-byte-array
    function toUTF8Array(str) {
      var utf8 = [];
      for (var i=0; i < str.length; i++) {
        var charcode = str.charCodeAt(i);
        if (charcode < 0x80) utf8.push(charcode);
        else if (charcode < 0x800) {
          utf8.push(0xc0 | (charcode >> 6),
              0x80 | (charcode & 0x3f));
        }
        else if (charcode < 0xd800 || charcode >= 0xe000) {
          utf8.push(0xe0 | (charcode >> 12),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
        // surrogate pair
        else {
          i++;
          // UTF-16 encodes 0x10000-0x10FFFF by
          // subtracting 0x10000 and splitting the
          // 20 bits of 0x0-0xFFFFF into two halves
          charcode = 0x10000 + (((charcode & 0x3ff)<<10)
            | (str.charCodeAt(i) & 0x3ff));
          utf8.push(0xf0 | (charcode >>18),
              0x80 | ((charcode>>12) & 0x3f),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
      }
      return utf8;
    }
    return toUTF8Array(s);
  };

}();

(function (factory) {
  if (typeof define === 'function' && define.amd) {
      define([], factory);
  } else if (typeof exports === 'object') {
      module.exports = factory();
  }
}(function () {
    return qrcode;
}));
</script>
<script>(function () {
  var S = { session: null, users: [], tlsPorts: [], plainPorts: [], editName: null, confirmCb: null, filter: '', ops: {}, fps: {}, host: '' };

  function $(id) { return document.getElementById(id); }
  function show(v) { ['view-login', 'view-app'].forEach(function (x) { $(x).classList.add('hide'); }); $(v).classList.remove('hide'); }
  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function ic(n) { return '<svg class="icn" aria-hidden="true"><use href="#i-' + n + '"></use></svg>'; }
  function faN(n) { try { return (+n || 0).toLocaleString('fa-IR'); } catch (e) { return String(n); } }
  var tT;
  function toast(m) { var t = $('toast'); t.textContent = m; t.classList.remove('hide'); clearTimeout(tT); tT = setTimeout(function () { t.classList.add('hide'); }, 2600); }
  function copy(txt, msg) {
    var fb = function () { var ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { toast(msg || 'کپی شد'); }, function () { fb(); toast(msg || 'کپی شد'); });
    else { fb(); toast(msg || 'کپی شد'); }
  }
  function api(m, p, body, cb) {
    fetch(p, { method: m, headers: body ? { 'content-type': 'application/json' } : {}, body: body ? JSON.stringify(body) : null })
      .then(function (r) { return r.json().then(function (j) { return { s: r.status, j: j }; }, function () { return { s: r.status, j: {} }; }); })
      .then(function (o) { if (o.s === 401 && p !== '/api/login') { show('view-login'); return; } cb(o.j, o.s); })
      .catch(function () { toast('خطای شبکه'); });
  }

  /* ---------- انتخابگر سفارشی (شیت مدرن — جایگزین dropdown خاموش سیستم) ---------- */
  var PK_OPS = {
    mci: { fa: 'همراه اول', ic: 'sim', sub: 'MCI — خط اپراتور اول' },
    irancell: { fa: 'ایرانسل', ic: 'sim', sub: 'Irancell — خط اپراتور دوم' },
    rightel: { fa: 'رایتل', ic: 'sim', sub: 'Rightel — خط مخصوص رایتل' },
    mkb: { fa: 'مخابرات', ic: 'server', sub: 'TIC — خط ثابت مخابرات' },
    fiber: { fa: 'فیبر نوری', ic: 'zap', sub: 'FTTH — اینترنت پرسرعت فیبر' },
    modem: { fa: 'مودم TD-LTE', ic: 'wifi', sub: 'اینترنت بی‌سیم ثابت' }
  };
  var PK_FPS = {
    chrome: { fa: 'کروم (Chrome)', ic: 'globe', sub: 'پیشنهاد پنل — سازگار با همه سرویس‌ها' },
    firefox: { fa: 'فایرفاکس (Firefox)', ic: 'globe', sub: 'مخصوص مرورگر فایرفاکس' },
    safari: { fa: 'سافاری (Safari)', ic: 'globe', sub: 'مرورگر اپل' },
    ios: { fa: 'آیفون (iOS)', ic: 'user', sub: 'مناسب کلاینت‌های آیفون (${_k(250)}، ${_k(255)})' },
    android: { fa: 'اندروید (Android)', ic: 'user', sub: 'مناسب ${_k(248)} و ${_k(256)} اندروید' },
    edge: { fa: 'اج (Edge)', ic: 'globe', sub: 'مرورگر مایکروسافت اج' },
    random: { fa: 'تصادفی (Random)', ic: 'refresh', sub: 'هر بار یک اثر انگشت متفاوت' }
  };
  function pkDef(kind) {
    if (kind === 'op') {
      var items = [{ v: '', fa: 'پیش‌فرض — بدون اپراتور خاص', sub: 'برای همه سیم‌کارت‌ها و خطوط', ic: 'globe' }];
      var src = S.ops && Object.keys(S.ops).length ? S.ops : PK_OPS;
      Object.keys(src).forEach(function (k) { items.push({ v: k, fa: (src[k] || {}).fa || k, sub: (PK_OPS[k] || {}).sub || ('خط مخصوص ' + ((src[k] || {}).fa || k)), ic: (PK_OPS[k] || {}).ic || 'sim' }); });
      return { title: 'انتخاب سیم‌کارت / اپراتور', items: items };
    }
    if (kind === 'fp') {
      var src2 = S.fps && Object.keys(S.fps).length ? S.fps : PK_FPS;
      var items2 = [];
      Object.keys(src2).forEach(function (k) { items2.push({ v: k, fa: (src2[k] || {}).fa || k, sub: (PK_FPS[k] || {}).sub || '', ic: (PK_FPS[k] || {}).ic || 'fp' }); });
      return { title: 'انتخاب اثر انگشت TLS', items: items2 };
    }
    return { title: 'انتخاب واحد حجم', items: [
      { v: '1073741824', fa: 'گیگابایت (GB)', sub: 'مناسب حجم‌های ماهانه — پیشنهاد پنل', ic: 'unit' },
      { v: '1048576', fa: 'مگابایت (MB)', sub: 'برای حجم‌های کوچک تست', ic: 'unit' },
      { v: '1099511627776', fa: 'ترابایت (TB)', sub: 'برای حجم‌های خیلی بزرگ', ic: 'unit' }
    ] };
  }
  function pkRender(el) {
    var v = el.value || '';
    var items = el._items || [];
    var cur = null;
    for (var k = 0; k < items.length; k++) if (items[k].v === v) cur = items[k];
    var lbl = el.querySelector('.pklbl');
    var pi = el.querySelector('.pkic');
    if (!lbl || !pi) return;
    if (cur) { lbl.textContent = cur.fa; lbl.classList.remove('ph'); pi.innerHTML = ic(cur.ic || 'sim'); }
    else { lbl.textContent = el._ph || '—'; lbl.classList.add('ph'); }
  }
  function pkSet(el, v) { el.value = v; pkRender(el); }
  function pkLabel(el) {
    var items = el._items || [];
    for (var k = 0; k < items.length; k++) if (items[k].v === (el.value || '')) return items[k].fa;
    return '';
  }
  function pkFill(el, kind, val) {
    var d = pkDef(kind);
    el._items = d.items;
    pkSet(el, val === undefined ? (el.value || (d.items[0] ? d.items[0].v : '')) : val);
  }
  var PK_CUR = null;
  function pkClose() {
    var m = $('pks-mask'); if (m) m.classList.remove('show');
    if (PK_CUR) PK_CUR.classList.remove('open');
    PK_CUR = null;
  }
  function pkOpen(el) {
    var d = pkDef(el._kind);
    PK_CUR = el;
    var box = $('pks-box'); if (!box) return;
    var h = '<div class="pks-grip"></div><div class="pks-hd"><b>' + esc(d.title) + '</b><span class="sp"></span><span class="pkx" id="pks-x">' + ic('x') + '</span></div>';
    d.items.forEach(function (it) {
      var sel = it.v === (el.value || '');
      h += '<div class="pkopt' + (sel ? ' sel' : '') + '" data-v="' + esc(String(it.v)) + '"><span class="pkic">' + ic(it.ic || 'sim') + '</span><span class="pkt"><b>' + esc(it.fa) + '</b>' + (it.sub ? '<span>' + esc(it.sub) + '</span>' : '') + '</span>' + (sel ? '<span class="pkck">' + ic('check') + '</span>' : '') + '</div>';
    });
    box.innerHTML = h;
    $('pks-mask').classList.add('show');
    el.classList.add('open');
    box.querySelectorAll('.pkopt').forEach(function (o) {
      o.addEventListener('click', function () {
        var v = o.getAttribute('data-v');
        pkSet(el, v);
        pkClose();
        if (el._onChange) el._onChange(v);
      });
    });
    var x = $('pks-x'); if (x) x.onclick = pkClose;
  }
  function pkInit(el, kind, ph, onChange) {
    if (!el) return;
    el._kind = kind; el._ph = ph || '—'; el._onChange = onChange || null; el._items = [];
    el.innerHTML = '<span class="pkic">' + ic('sim') + '</span><span class="pklbl ph">' + esc(el._ph) + '</span><span class="pkchev">' + ic('chev') + '</span>';
    el.addEventListener('click', function () { pkOpen(el); });
  }
  $('pks-mask').addEventListener('click', function (e) { if (e.target === this) pkClose(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') pkClose(); });

  /* ---------- مخزن آی‌پی‌های پرسرعت (کشور خروجی: هلند 🇳🇱) ----------
   * سرورهای هلند با relay واقعی SNI تأیید شده‌اند (cf-ray=AMS)؛
   * سرورهای SoftEther ژاپن حذف شدند چون relay نیستند و در مسابقه اتصال ترافیک را خراب می‌کنند */
  var IPREPO = [
    { h: 'proxyip.nl.cmliussss.net', fa: 'هلند — مخزن چرخشی (۲۵ سرور NL)' },
    { h: '178.62.206.22', fa: 'هلند — DigitalOcean آمستردام' },
    { h: '46.30.41.73', fa: 'هلند — Iron Hosting' },
    { h: '185.130.224.105', fa: 'هلند — Hostkey' },
    { h: '147.45.117.151', fa: 'هلند — مخزن NL' },
    { h: '147.90.11.46', fa: 'هلند — مخزن NL' },
    { h: 'proxyip.cmliussss.net', fa: 'پروژه CM — جهانی (پشتیبان)' },
    { h: 'proxyip.sg.cmliussss.net', fa: 'پروژه CM — سنگاپور' },
    { h: '${_k(160)}.jp.${_k(257)}.net', fa: 'پروژه CM — ژاپن' },
    { h: '${_k(160)}.fxxk.dedyn.io', fa: 'پروژه CM — جهانی' }
  ];
  function curProxyList() { return (S.session && S.session.settings && S.session.settings.${_k(39)}) || []; }
  function applyProxyList(list) {
    if (S.session && S.session.settings) S.session.settings.${_k(39)} = list;
    edProxy.set(list);
    renderRepo();
  }
  function saveProxyList(list, okMsg) {
    api('POST', '/api/settings', { ${_k(39)}: list }, function (j, s2) {
      if (s2 === 200) { applyProxyList(j.${_k(39)} || list); fetchGeo(); if (okMsg) toast(okMsg); }
      else { var m = $('repo-msg'); if (m) m.textContent = (j && j.error) || 'خطا در ذخیره'; toast((j && j.error) || 'خطا در ذخیره ${_k(244)}‌ها'); }
    });
  }
  function renderRepo() {
    var g = $('proxyrepo'); if (!g) return;
    var cur = curProxyList();
    var cnt = $('rp-count'); if (cnt) cnt.textContent = faN(IPREPO.length);
    /* چیپ کشور خروجی غالب: هلند 🇳🇱 */
    var ccEl = $('rp-cc');
    if (ccEl) {
      var nlCount = cur.filter(function (h) { return GEO[h] && GEO[h].cc === 'NL'; }).length;
      var firstG = cur.length && GEO[cur[0]] ? GEO[cur[0]] : null;
      ccEl.innerHTML = firstG && firstG.cc ? ('کشور خروجی غالب: <b dir="ltr">' + (firstG.flag || '') + ' ' + esc(firstG.fa || firstG.cc) + '</b>' + (nlCount ? ' — ' + faN(nlCount) + ' سرور هلند فعال' : '')) : 'کشور خروجی غالب: هلند 🇳🇱';
    }
    g.innerHTML = '';
    IPREPO.forEach(function (r) {
      var inList = cur.indexOf(r.h) > -1;
      var geo = GEO[r.h] || null;
      var d = document.createElement('div');
      d.className = 'rpit' + (inList ? ' in' : '');
      d.innerHTML = '<span class="rpi">' + ic('shield') + '</span><span class="rpt"><b>' + (geo && geo.flag ? '<i class="rpfl" title="' + esc(geo.fa || geo.cc) + '">' + geo.flag + '</i> ' : '') + esc(r.h) + '</b><span>' + (geo && geo.fa && geo.cc ? esc(geo.fa) + ' — ' : '') + esc(r.fa) + '</span></span>';
      var b = document.createElement('button'); b.className = 'rpa'; b.type = 'button';
      if (inList) { b.textContent = 'در پنل ✓'; }
      else {
        b.textContent = '+ افزودن';
        b.onclick = function () { var list = curProxyList().slice(); list.push(r.h); b.textContent = '…'; saveProxyList(list, 'آی‌پی به ${_k(244)}‌ها اضافه و ذخیره شد'); };
      }
      d.appendChild(b);
      g.appendChild(d);
    });
  }
  /* ---------- جغرافیای ${_k(247)}ها از سرور (فلگ + کشور) ---------- */
  var GEO = {};
  var geoTimer = null;
  function fetchGeo() {
    clearTimeout(geoTimer);
    geoTimer = setTimeout(function () {
      var hosts = curProxyList().slice();
      IPREPO.forEach(function (r) { if (hosts.indexOf(r.h) < 0) hosts.push(r.h); });
      hosts = hosts.filter(Boolean).slice(0, 40);
      if (!hosts.length) return;
      api('POST', '/api/geoip', { hosts: hosts }, function (j) {
        if (j && j.geo) { GEO = j.geo || {}; renderRepo(); edProxy.set(curProxyList()); }
      });
    }, 250);
  }
  function fmtB(n) {
    n = +n || 0; var u = ['B', 'KB', 'MB', 'GB', 'TB', 'PB'], i = 0;
    while (Math.abs(n) >= 1024 && i < u.length - 1) { n /= 1024; i++; }
    return (i === 0 ? n : n.toFixed(2)) + ' ' + u[i];
  }
  function fmtDate(ts) {
    if (!ts) return '—';
    try { return new Date(ts).toLocaleDateString('fa-IR') + ' ' + new Date(ts).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }); } catch (e) { return new Date(ts).toISOString().slice(0, 16).replace('T', ' '); }
  }
  function fmtLeft(ts) {
    if (!ts) return '∞';
    var ms = ts - Date.now();
    if (ms <= 0) return 'منقضی شده';
    var m = Math.floor(ms / 60000), d = Math.floor(m / 1440), h = Math.floor((m % 1440) / 60), mm = m % 60;
    var out = [];
    if (d) out.push(d + ' روز');
    if (h) out.push(h + ' ساعت');
    if (mm && !d) out.push(mm + ' دقیقه');
    return out.length ? out.join(' و ') + ' مانده' : 'کمتر از یک دقیقه';
  }

  /* ---------- ساعت زنده سرور ---------- */
  function tickClock() {
    var s;
    try { s = new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit', second: '2-digit' }); }
    catch (e) { s = new Date().toTimeString().slice(0, 8); }
    var a = $('dash-clock'), b = $('si-time'), c = $('login-clock');
    if (a) a.textContent = s;
    if (b) b.textContent = s;
    if (c) c.textContent = s;
    var ds = '';
    try { ds = new Date().toLocaleDateString('fa-IR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }); } catch (e) {}
    if (ds && ds !== tickClock.__d) {
      tickClock.__d = ds;
      document.querySelectorAll('[data-fadate]').forEach(function (el) { el.textContent = ds; });
    }
  }
  setInterval(tickClock, 1000);

  /* ---------- پینگ زنده پنل (RTT واقعی شبکه با Performance Timing + کد کولو) ----------
   * قبلاً کل طول fetch (شامل DNS/TLS سرد و هندلر) اندازه گرفته می‌شد؛ حالا
   * responseStart-requestStart فقط RTT واقعی شبکه را می‌دهد — عدد پایین‌تر و صادقانه‌تر */
  function pingOnce() {
    return new Promise(function (resolve) {
      var t0 = performance.now();
      fetch('/health?_p=' + Date.now() + Math.random().toString(36).slice(2, 6), { cache: 'no-store' }).then(function (r) {
        return r.json().then(function (j) { resolve({ ms: Math.max(1, Math.round(performance.now() - t0)), colo: j && j.colo || '' }); }, function () { resolve({ ms: Math.max(1, Math.round(performance.now() - t0)), colo: '' }); });
      }).catch(function () { resolve({ ms: -1, colo: '' }); });
    });
  }
  function pingPanel() {
    /* سه اندازه‌گیری پشت‌سرهم؛ کمترین = پینگ واقعی شبکه بدون نوسان */
    Promise.all([pingOnce(), pingOnce(), pingOnce()]).then(function (rs) {
      var ok = rs.filter(function (x) { return x.ms > 0; });
      if (!ok.length) { ['si-ping', 'ab-ping'].forEach(function (id) { var el = $(id); if (el) el.innerHTML = '<span class="stt off">ناموفق</span>'; }); return; }
      var ms = Math.min.apply(null, ok.map(function (x) { return x.ms; }));
      var colo = '';
      ok.forEach(function (x) { if (x.colo) colo = x.colo; });
      try {
        /* RTT واقعی از PerformanceResourceTiming — فقط اندازه‌گیری‌های تازه (۶۰s اخیر) */
        var now = performance.now();
        var rtts = performance.getEntriesByType('resource').filter(function (e) { return e.name.indexOf('/health?_p=') > -1 && e.requestStart > 0 && e.responseStart > e.requestStart && now - e.startTime < 65000; }).map(function (e) { return Math.round(e.responseStart - e.requestStart); });
        if (rtts.length) ms = Math.min(ms, Math.min.apply(null, rtts));
      } catch (e) {}
      var cls = ms < 150 ? 'on' : (ms < 350 ? 'exp' : 'off');
      var q = cls === 'on' ? 'عالی' : (cls === 'exp' ? 'متوسط' : 'دور');
      var txt = faN(ms) + ' میلی‌ثانیه — بهترین از ۳ (' + q + ')' + (colo ? ' · کولو ' + colo : '');
      ['si-ping', 'ab-ping'].forEach(function (id) { var el = $(id); if (el) el.innerHTML = '<span class="stt ' + cls + '">' + txt + '</span>'; });
    });
  }
  setInterval(pingPanel, 60000);

  /* ---------- سهمیه‌های کلادفلر (درخواست‌ها + حجم KV + عملیات) ----------
   * سه رنگ: زیر ۶۰٪ سبز (آزاد) — ۶۰ تا ۸۵٪ زرد (مصرف متوسط) — بالای ۸۵٪ قرمز (کم مانده) */
  function qCls(p) { return p >= 85 ? 'bad' : (p >= 60 ? 'warn' : 'ok'); }
  function qTxt(c) { return c === 'bad' ? 'کم مانده' : (c === 'warn' ? 'مصرف متوسط' : 'آزاد'); }
  var _qTimer = null, _qEnd = 0;
  var _d1retry13 = 0;
  function setBar(p, used, lim, fmt, force) {
    var pct = lim > 0 ? Math.min(100, Math.round((used || 0) * 100 / lim)) : 0;
    var c = qCls(pct);
    if (force) { if (force.cls) c = force.cls; if (typeof force.pct === 'number') pct = force.pct; }
    var bar = $('qb-' + p);
    if (bar) { bar.className = c; bar.style.width = (pct > 0 ? Math.max(2.5, pct) : 0) + '%'; }
    var v = $('qv-' + p);
    if (v) v.textContent = fmt(used || 0) + ' / ' + fmt(lim);
    var st = $('qs-' + p);
    if (st) { st.className = 'qst ' + c; st.textContent = (force && force.txt) || qTxt(c); }
    var pc = $('qp-' + p);
    if (pc) { pc.className = 'qpct ' + c; pc.textContent = faN(pct) + '٪'; }
    return pct;
  }
  function renderQuota(j) {
    if (!j || typeof j !== 'object') return;
    var dead = !!j.kvWriteDead;
    setBar('req', j.requests && j.requests.used, (j.requests && j.requests.limit) || 100000, faN);
    setBar('kv', j.kv && j.kv.bytes, (j.kv && j.kv.limit) || 1073741824, fmtB);
    setBar('wr', j.ops && j.ops.writes, (j.ops && j.ops.writeLimit) || 1000, faN, dead ? { cls: 'bad', pct: 100, txt: 'تمام شده' } : null);
    setBar('rd', j.ops && j.ops.reads, (j.ops && j.ops.readLimit) || 100000, faN);
    /* fix-13f: سهمیه‌های D1 پنل + نودها — همان سبک سهمیه‌ها */
    function qDead(p, pend) {
      var v = $('qv-' + p), st2 = $('qs-' + p), pc = $('qp-' + p), b = $('qb-' + p);
      if (v) v.textContent = '— / —';
      if (st2) { st2.className = pend ? 'qst warn' : 'qst bad'; st2.textContent = pend ? 'بررسی مجدد…' : 'D1 قطع'; }
      if (pc) { pc.className = pend ? 'qpct warn' : 'qpct bad'; pc.textContent = '—'; }
      if (b) { b.className = pend ? 'warn' : 'bad'; b.style.width = '0%'; }
    }
    var dj = j.d1;
    if (dj && dj.ok) {
      setBar('d1w', dj.today && dj.today.rowsWritten, dj.writeLimit || 100000, faN);
      setBar('d1r', dj.today && dj.today.rowsRead, dj.readLimit || 5000000, faN);
      var d1t = $('qv-d1t');
      if (d1t) d1t.textContent = fmtB(dj.totalUp || 0) + ' ↑ · ' + fmtB(dj.totalDown || 0) + ' ↓';
    } else {
      var pend13 = _d1retry13 < 3;
      qDead('d1w', pend13); qDead('d1r', pend13);
      var d1t2 = $('qv-d1t');
      if (d1t2) d1t2.textContent = '—';
      /* fix-13i: تا ۳ تلاش دیگر (خطای گذرا) — فقط بعد از ۳ شکست پیاپی «قطع» واقعی */
      if (pend13) { _d1retry13++; setTimeout(loadStats, _d1retry13 * 3000); }
    }
    /* fix-13g: آمار نودها به صفحهٔ اختصاصی «نودها» منتقل شد */
    /* منبع داده: شمارش دقیق کلادفلر یا برآورد پنل */
    var scchip = $('q-srcchip');
    if (scchip) scchip.textContent = j.source === 'cloudflare' ? 'داده دقیق کلادفلر' : 'برآورد پنل';
    var srcnote = $('q-srcnote');
    if (srcnote) srcnote.textContent = j.source === 'cloudflare' ? 'شمارش دقیق از GraphQL کلادفلر — کل اکانت، همه‌ی ورکرها' : 'شمارش شامل ترافیک خود پنل هم می‌شود — اعداد تقریبی و زنده‌اند';
    /* هشدار تمام‌شدن واقعی سهمیه نوشتن KV */
    var bn = $('q-banner');
    if (bn) {
      if (dead) {
        var wrU = (j.ops && j.ops.writes) || 0, wrL = (j.ops && j.ops.writeLimit) || 1000;
        bn.innerHTML = ic('zap') + '<span>سهمیه نوشتن KV امروز <b>واقعاً تمام شده</b> — <b>' + faN(wrU) + ' از ' + faN(wrL) + '</b> (شمارش دقیق کلادفلر). تا بازنشانی <b class="qb-cd">--:--:--</b> ذخیره تنظیمات / ساخت و ویرایش کاربر کار نمی‌کند؛ خواندن، اشتراک و ${_k(258)} کاملاً سالم‌اند. ریست: ۰۰:۰۰ UTC (۰۳:۳۰ بامداد تهران).</span>';
        bn.style.display = 'flex';
      } else { bn.style.display = 'none'; bn.innerHTML = ''; }
    }
    /* سطرهای وضعیت سیستم */
    /* fix-13e: وضعیت سیستم فقط وضعیت اتصال — سهمیه‌ها در بخش «سهمیه‌های کلادفلر»، آمار نودها در کارت نود (ابزارها) */
    var d1w = $('si-d1wrap'), d1st = $('si-d1st');
    if (d1w && d1st) {
      var dj = j.d1;
      d1w.style.display = '';
      if (dj && dj.ok) { d1st.innerHTML = '<span class="stt ok">🟢 متصل</span>'; _d1retry13 = 0; }
      else if (_d1retry13 > 0 && _d1retry13 < 3) d1st.innerHTML = '<span class="stt exp">⏳ در حال بررسی…</span>';
      else d1st.innerHTML = '<span class="stt bad">🔴 قطع — مترینگ روی KV</span>';
    }
    var hr = $('hero-req');
    if (hr) hr.innerHTML = ic('gauge') + faN((j.requests && j.requests.used) || 0) + ' درخواست امروز';
    var ab = $('ab-req'); if (ab) ab.textContent = faN((j.requests && j.requests.used) || 0);
    /* روند ۷ روز اخیر */
    var hb = $('q-hist');
    if (hb) {
      var h = (j.history || []).slice(-7);
      var mx = 1;
      h.forEach(function (d) { mx = Math.max(mx, d.req || 0); });
      while (h.length < 7) h.unshift(null);
      hb.innerHTML = h.map(function (d, i) {
        if (!d) return '<div class="hb"><i style="height:3px;opacity:.22"></i><span>—</span></div>';
        var pct = d.req ? Math.max(8, Math.round((d.req || 0) / mx * 100)) : 3;
        var today = i === h.length - 1;
        var lbl = today ? 'امروز' : String(d.d || '').slice(5).replace('-', '/');
        return '<div class="hb' + (today ? ' today' : '') + '" title="' + faN(d.req || 0) + ' درخواست"><i style="height:' + pct + '%"></i><span>' + lbl + '</span></div>';
      }).join('');
    }
    var kv = j.kv || {};
    var qs = $('q-scan');
    if (qs) qs.innerHTML = kv.scanAt ? ('آخرین اسکن حجم KV: <b>' + fmtDate(kv.scanAt) + '</b>') : 'اسکن حجم KV در اولین بازدید انجام می‌شود';
    /* شمارش معکوس بازنشانی (۰۰:۰۰ UTC) */
    _qEnd = Date.now() + (j.resetInMs || 0);
    if (_qTimer) { clearInterval(_qTimer); _qTimer = null; }
    function tickQ() {
      var ms = Math.max(0, _qEnd - Date.now());
      var s = Math.floor(ms / 1000), h2 = Math.floor(s / 3600), m2 = Math.floor((s % 3600) / 60), s2 = s % 60;
      function pp(n) { return (n < 10 ? '0' : '') + n; }
      var txt = pp(h2) + ':' + pp(m2) + ':' + pp(s2);
      var a = $('q-reset-in'), b = $('si-reset'), c2 = document.querySelector('#q-banner .qb-cd');
      if (a) a.textContent = txt;
      if (b) b.textContent = txt;
      if (c2) c2.textContent = txt;
    }
    tickQ();
    _qTimer = setInterval(tickQ, 1000);
  }
  function loadCachedStats() {
    try {
      var c = JSON.parse(localStorage.getItem('god-stats') || 'null');
      var today = new Date().toISOString().slice(0, 10);
      if (c && c.j && c.j.date === today && Date.now() - c.at < 600000) renderQuota(c.j);
    } catch (e) {}
  }
  function loadStats() {
    api('GET', '/api/stats', null, function (j, s) {
      if (s !== 200 || !j || !j.requests) return;
      try { localStorage.setItem('god-stats', JSON.stringify({ at: Date.now(), j: j })); } catch (e) {}
      renderQuota(j);
    });
  }
  setInterval(function () { if (S.session) loadStats(); }, 120000);

  /* ---------- شمارنده متحرک ---------- */
  function animNum(el, to) {
    if (!el) return;
    var from = +(el.getAttribute('data-v') || 0);
    el.setAttribute('data-v', to);
    if (from === to) { el.textContent = faN(to); return; }
    var t0 = performance.now();
    function step(t) {
      var k = Math.min(1, (t - t0) / 620);
      k = 1 - Math.pow(1 - k, 3);
      el.textContent = faN(Math.round(from + (to - from) * k));
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* ---------- ناوبری ---------- */
  var TITLES = { dash: 'داشبورد', users: 'کاربران', add: 'ساخت کاربر', tools: 'ابزارها', nodes: 'نودها', settings: 'تنظیمات' };
  function go(sec) {
    document.querySelectorAll('.nav button').forEach(function (b) { b.classList.toggle('act', b.getAttribute('data-sec') === sec); });
    document.querySelectorAll('section.sec').forEach(function (s) { s.classList.remove('act'); });
    $('sec-' + sec).classList.add('act');
    $('page-title').textContent = TITLES[sec] || '';
    if (sec === 'settings') fillSettings();
    if (sec === 'dash') { if (S.session) { loadStats(); loadUsers(); } }
    if (sec === 'users' && S.session) loadUsers();
  }
  document.querySelectorAll('.nav button').forEach(function (b) { b.onclick = function () { go(b.getAttribute('data-sec')); if (b.getAttribute('data-sec') === 'tools') loadBot(); }; });

  /* ---------- ورود و نشست کاربری ---------- */
  function boot() {
    api('GET', '/api/session', null, function (j) {
      /* fix-13k: اول وارد اپ شو؛ خطای رندر هیچ‌وقت نباید کاربر را در لاگین قفل کند */
      if (j && j.authed) { S.session = j; show('view-app'); try { renderApp(j); } catch (e13k) {} loadCachedUsers(); loadUsers(); loadBot(); }
      else { show('view-login'); }
    });
  }
  $('btn-login').onclick = function () {
    $('login-err').textContent = '';
    var btn = this;
    if (btn.disabled) return;
    btn.disabled = true;
    var orig = btn.innerHTML;
    btn.innerHTML = ic('refresh').replace('class="icn"', 'class="icn spin"') + 'در حال ورود…';
    /* fix-13j: نام کاربری فرم هم ارسال شود — wrapper سرور آن را چک می‌کند */
    api('POST', '/api/login', { user: (($('login-user') || {}).value || '').trim(), pass: $('login-pass').value }, function (j, s) {
      btn.disabled = false; btn.innerHTML = orig;
      if (s === 200) { $('login-pass').value = ''; boot(); } else {
        $('login-err').textContent = j.error || 'رمز اشتباه است';
        var lc = $('login-card');
        lc.classList.remove('shake'); void lc.offsetWidth; lc.classList.add('shake');
      }
    });
  };
  $('btn-logout').onclick = function () { api('POST', '/api/logout', null, function () { location.reload(); }); };
  $('login-pass').addEventListener('keydown', function (e) { if (e.key === 'Enter') $('btn-login').click(); });

  /* ---------- نمایش/مخفی کردن رمز ---------- */
  function bindEye(btnId, inpId) {
    var b = $(btnId); if (!b) return;
    b.onclick = function () {
      var i = $(inpId), on = i.type === 'password';
      i.type = on ? 'text' : 'password';
      b.innerHTML = ic(on ? 'eyeoff' : 'eye');
      b.title = on ? 'مخفی کردن رمز' : 'نمایش رمز';
    };
  }
  bindEye('login-eye', 'login-pass');
  bindEye('set-eye', 'set-newpass');

  /* ---------- کشور/شهر دیتاسنتر‌های کلادفلر (نمایش فارسی) ---------- */
  var COLO_FA = {
    HKG: 'هنگ‌کنگ — چین', NRT: 'توکیو — ژاپن', KIX: 'اوساکا — ژاپن', SIN: 'سنگاپور', ICN: 'سئول — کره جنوبی',
    FRA: 'فرانکفورت — آلمان', AMS: 'آمستردام — هلند', LHR: 'لندن — انگلیس', CDG: 'پاریس — فرانسه',
    MXP: 'میلان — ایتالیا', MRS: 'مارسی — فرانسه', VIE: 'وین — اتریش', ZRH: 'زوریخ — سوئیس', MAD: 'مادرید — اسپانیا',
    WAW: 'ورشو — لهستان', BUC: 'بخارست — رومانی', OTP: 'بخارست — رومانی', ARN: 'استکهلم — سوئد', CPH: 'کپنهاگ — دانمارک',
    IST: 'استانبول — ترکیه', DXB: 'دبی — امارات', DOH: 'دوحه — قطر', BAH: 'بحرین', RUH: 'ریاض — عربستان',
    BOM: 'بمبئی — هند', DEL: 'دهلی — هند', MAA: 'چنای — هند', CGP: 'چیتاگونگ — بنگلادش',
    KHI: 'کراچی — پاکستان', ISB: 'اسلام‌آباد — پاکستان', LHE: 'لاهور — پاکستان',
    IAD: 'واشنگتن — آمریکا', MIA: 'میامی — آمریکا', LAX: 'لس‌آنجلس — آمریکا', ORD: 'شیکاگو — آمریکا', ATL: 'آتلانتا — آمریکا',
    YYZ: 'تورنتو — کانادا', GRU: 'سائوپائولو — برزیل', JNB: 'ژوهانسبورگ — آفریقای جنوبی', SYD: 'سیدنی — استرالیا'
  };
  function coloFa(code) { return COLO_FA[String(code || '').toUpperCase()] || ''; }

  function renderApp(j) {
    $('kvchip').innerHTML = '<span class="dot"></span>' + (j.kvBound ? 'KV متصل' : 'KV غیرفعال');
    $('kvchip').className = 'chip ' + (j.kvBound ? 'on' : 'off');
    $('no-kv').classList.toggle('hide', !!j.kvBound);
    var tg = (j.settings && j.settings.telegram) || j.telegram || '#';
    /* fix-13k: نوشتن با گارد — عنصرهای تلگرام نباید رندر اپ را بترکانند */
    var _t13 = $('dash-telegram'); if (_t13) { _t13.textContent = tg; _t13.href = tg; }
    var _t14 = $('side-telegram'); if (_t14) _t14.href = tg;
    var _t15 = $('ro-telegram'); if (_t15) { _t15.href = tg; _t15.textContent = tg; }
    /* دیتاسنتر کلادفلر + پینگ زنده */
    var colo = j.colo || '—';
    var coloTxt = colo !== '—' ? (colo + (coloFa(colo) ? ' — ' + coloFa(colo) : '')) : '—';
    var hc = $('hero-colo'); if (hc) { var hsp = hc.querySelector('span[dir=ltr]'); if (hsp) hsp.textContent = coloTxt; }
    var ab = $('ab-colo'); if (ab) ab.textContent = coloTxt;
    var ae = $('ab-entries'); if (ae) ae.textContent = j.entryIps ? faN(j.entryIps) + ' مسیر مستقیم IP در اشتراک' : '—';
    /* جزئیات وضعیت سیستم */
    var sv = $('si-ver'); if (sv) sv.textContent = j.version || '';
    var sa = $('si-addrs');
    if (sa) sa.textContent = faN(((j.settings && j.settings.addresses) || []).length) + ' آیتم';
    pingPanel();
    loadCachedStats();
    loadStats();
  }

  /* ---------- شبکه پورت‌ها (فرم‌ها) ---------- */
  function portsGrid(cid, selected, allId) {
    var box = $(cid); box.innerHTML = '';
    var all = [];
    (S.tlsPorts || []).forEach(function (p) { all.push({ p: p, tls: true }); });
    (S.plainPorts || []).forEach(function (p) { all.push({ p: p, tls: false }); });
    all.forEach(function (x) {
      var l = document.createElement('label'); l.className = 'popt';
      var c = document.createElement('input'); c.type = 'checkbox'; c.value = x.p;
      c.checked = !!(selected && selected.length && selected.indexOf(x.p) > -1);
      l.appendChild(c);
      var s = document.createElement('span'); s.textContent = x.p;
      l.appendChild(s);
      var b = document.createElement('span'); b.style.cssText = 'font-size:9.5px;color:' + (x.tls ? '#7ee2b8' : '#fcd34d') + ';font-weight:700';
      b.textContent = x.tls ? 'TLS' : 'P';
      l.appendChild(b);
      box.appendChild(l);
    });
    var sync = function () {
      var any = Array.prototype.some.call(box.querySelectorAll('input'), function (i) { return i.checked; });
      if (allId) $(allId).checked = !any;
    };
    box.addEventListener('change', sync);
    sync();
  }
  function portsFrom(cid, allId) {
    if ($(allId).checked) return [];
    var out = [];
    $(cid).querySelectorAll('input').forEach(function (i) { if (i.checked) out.push(+i.value); });
    return out;
  }

  /* ---------- بارگذاری کاربران (کش محلی برای سرعت + به‌روزرسانی پس‌زمینه) ---------- */
  function cacheUsers(j) {
    try { localStorage.setItem('god-users', JSON.stringify({ at: Date.now(), j: { users: j.users, tlsPorts: j.tlsPorts, plainPorts: j.plainPorts, totals: j.totals, operators: j.operators, fingerprints: j.fingerprints, host: j.host } })); } catch (e) {}
  }
  function applyUsers(j) {
    S.users = j.users || [];
    S.tlsPorts = j.tlsPorts || [];
    S.plainPorts = j.plainPorts || [];
    S.ops = j.operators || {};
    S.fps = j.fingerprints || {};
    if (j.host) S.host = j.host;
    fillFpSelects();
    renderStats(j.totals || {});
    renderUsers();
  }
  function loadCachedUsers() {
    try {
      var c = JSON.parse(localStorage.getItem('god-users') || 'null');
      if (!c || !c.j || !c.j.users || Date.now() - c.at > 3600000) return;
      applyUsers(c.j);
    } catch (e) {}
  }
  function loadUsers() {
    api('GET', '/api/users', null, function (j, s) {
      if (s !== 200) return;
      cacheUsers(j);
      applyUsers(j);
    });
  }
  /* ---------- اثر انگشت TLS و اپراتور: پرکردن انتخابگرها ---------- */
  function faFp(id) { return (S.fps[id] || PK_FPS[id] || {}).fa || id || 'chrome'; }
  function faOp(id) { return (S.ops[id] || PK_OPS[id] || {}).fa || ''; }
  function fillFpSelects() {
    ['nu-fp', 'ed-fp'].forEach(function (id) {
      var el = $(id); if (!el) return;
      var cur = el.value || 'chrome';
      var def = pkDef('fp');
      var ok = false;
      def.items.forEach(function (it) { if (it.v === cur) ok = true; });
      pkFill(el, 'fp', ok ? cur : 'chrome');
    });
    ['nu-op', 'ed-op'].forEach(function (id) {
      var el = $(id); if (!el) return;
      pkFill(el, 'op', el.value || '');
    });
  }
  /* ---------- کاربران تازه ---------- */
  function renderRecent() {
    var box = $('dash-recent'); if (!box) return;
    var arr = S.users.slice().sort(function (a, b) { return (b.createdAt || 0) - (a.createdAt || 0); }).slice(0, 4);
    if (!arr.length) { box.innerHTML = '<div class="mut" style="padding:6px 0">هنوز کاربری ساخته نشده است — از بخش «ساخت کاربر» شروع کنید</div>'; return; }
    box.innerHTML = arr.map(function (u) {
      var stt = statusOf(u);
      var opFa = (S.ops[u.operator] || {}).fa || '';
      return '<div class="rct"><span class="uav">' + esc((u.name[0] || '?').toUpperCase()) + '</span><span class="rn">' + esc(u.name) + '</span>' + (opFa ? '<span class="badge op">' + ic('sim') + esc(opFa) + '</span>' : '') + '<span class="rv"><span class="stt ' + stt[0] + '">' + stt[1] + '</span>' + fmtB(u.total) + '</span></div>';
    }).join('');
  }
  function renderStats(t) {
    animNum($('st-users'), t.count || 0);
    animNum($('st-active'), t.active || 0);
    $('st-up').textContent = fmtB(t.up);
    $('st-down').textContent = fmtB(t.down);
    var tot = (t.up || 0) + (t.down || 0);
    $('st-total').textContent = fmtB(tot);
    $('st-quota').textContent = t.quotaSum ? fmtB(t.quotaSum) : '∞';
    $('st-off-sub').textContent = 'غیرفعال: ' + faN(t.disabled || 0) + ' — منقضی: ' + faN(t.expired || 0);
    $('st-usage-sub').textContent = t.quotaSum ? ('مصرف از سهمیه: ' + faN(Math.min(100, Math.round(tot * 100 / t.quotaSum))) + '٪') : 'آپلود + دانلود';
    $('st-quota-sub').textContent = 'مصرف‌شده کل: ' + fmtB(tot);
    var c = $('nav-users-count'); c.textContent = faN(t.count || 0); c.classList.remove('hide');
    var hu = $('hero-users');
    if (hu) hu.innerHTML = ic('users') + faN(t.count || 0) + ' کاربر — ' + faN(t.active || 0) + ' فعال';
    renderTop();
    renderSys(t);
    renderRecent();
  }
  function renderTop() {
    var box = $('dash-top');
    var arr = S.users.slice().sort(function (a, b) { return (b.total || 0) - (a.total || 0); }).slice(0, 5);
    if (!arr.length) { box.innerHTML = '<div class="mut" style="padding:6px 0">هنوز داده‌ای ثبت نشده است</div>'; return; }
    var mx = Math.max.apply(null, arr.map(function (u) { return u.total || 0; })) || 1;
    box.innerHTML = arr.map(function (u, i) {
      var w = Math.max(3, Math.round((u.total || 0) / mx * 100));
      return '<div class="tu"><div class="tu-h"><span class="tu-n"><span class="rk">' + faN(i + 1) + '</span>' + esc(u.name) + '</span><span class="tu-v">' + fmtB(u.total) + (u.quota ? ' <span class="mut">/ ' + faN(u.pct) + '٪</span>' : '') + '</span></div><div class="pb"><i class="' + barCls(u) + '" style="width:' + w + '%"></i></div></div>';
    }).join('');
  }
  function renderSys(t) {
    var kv = $('si-kv');
    if (kv) kv.innerHTML = (S.session && S.session.kvBound) ? '<span class="stt on">متصل</span>' : '<span class="stt off">غیرفعال</span>';
    var ho = (S.session && S.session.host) || '';
    var pi = ho.indexOf('://'); if (pi > -1) ho = ho.slice(pi + 3);
    var h = ho || location.host;
    var sh = $('si-host');
    if (sh) { sh.textContent = h; sh.onclick = function () { copy(h, 'دامنه کپی شد'); }; }
    var hh = $('hero-host');
    if (hh) { var sp = hh.querySelector('span[dir=ltr]'); if (sp) sp.textContent = h; }
    var pr = $('si-proxy');
    if (pr) {
      var n = ((S.session && S.session.settings && S.session.settings.${_k(39)}) || []).length;
      pr.textContent = faN(n) + ' آیتم';
    }
  }
  function statusOf(u) {
    if (u.enabled === false) return ['off', 'غیرفعال'];
    if (u.expiry && Date.now() >= u.expiry) return ['exp', 'منقضی'];
    if (u.quota > 0 && u.total >= u.quota) return ['exp', 'اتمام حجم'];
    return ['on', 'فعال'];
  }
  function barCls(u) {
    if (!u.quota) return 'inf';
    if (u.pct >= 100) return 'bad';
    if (u.pct >= 80) return 'warn';
    return '';
  }
  function renderUsers() {
    var tb = $('users-body'); tb.innerHTML = '';
    var f = S.filter.toLowerCase();
    S.users.filter(function (u) { return !f || (u.name + ' ' + (u.note || '') + ' ' + u.uuid).toLowerCase().indexOf(f) > -1; })
      .forEach(function (u) {
        var tr = document.createElement('tr');
        var stt = statusOf(u);
        var opFa = (S.ops[u.operator] || {}).fa || '';
        var fpFa = faFp(u.fp || 'chrome');
        var maxC = u.maxConn || 10;
        var conn = u.conns || 0;
        var portHtml = (u.ports && u.ports.length)
          ? u.ports.map(function (p) { var tls = S.tlsPorts.indexOf(p) > -1; return '<span class="badge ' + (tls ? 'tls' : 'p') + '">' + p + '</span>'; }).join('')
          : '<span class="mut">همه پورت‌ها</span>';
        tr.innerHTML =
          '<td><div style="display:flex;align-items:center;gap:9px"><span class="uav">' + esc((u.name[0] || '?').toUpperCase()) + '</span><div style="min-width:0"><div class="uname">' + esc(u.name) + '</div><div class="uuuid" title="کلیک=کپی UUID" data-act="cpuuid">' + esc(u.uuid) + '</div>' + (opFa ? '<span class="badge op">' + ic('sim') + esc(opFa) + '</span>' : '') + '<span class="badge fp" title="اثر انگشت TLS">' + ic('fp') + esc(fpFa) + '</span>' + (u.note ? '<div class="mut" style="font-size:11px">' + esc(u.note) + '</div>' : '') + '</div></div></td>' +
          '<td><span class="stt ' + stt[0] + '">' + stt[1] + '</span></td>' +
          '<td><span class="conns' + (conn > 0 ? ' on' : '') + '" title="افراد آنلاین (IP یکتا) — سقف: ' + faN(maxC) + ' نفر"><i></i>' + faN(conn) + ' / ' + faN(maxC) + '</span></td>' +
          '<td><div style="display:flex;align-items:center;gap:9px"><div class="pb" style="flex:1"><i class="' + barCls(u) + '" style="width:' + (u.quota ? u.pct : 100) + '%"></i></div><span style="font-size:11.5px;white-space:nowrap">' + fmtB(u.total) + (u.quota ? ' / ' + fmtB(u.quota) : ' / ∞') + '</span></div></td>' +
          '<td><div style="font-size:11.5px">' + (u.holdMs ? '⏳ اولین اتصال' : (u.expiry ? fmtDate(u.expiry) : '∞')) + '</div><div class="mut" style="font-size:10.5px">' + (u.holdMs ? 'تاریخ انقضا از اولین اتصال شروع می‌شود' : fmtLeft(u.expiry)) + '</div></td>' +
          '<td>' + (u.speed ? u.speed + ' Mb/s' : '∞') + '</td>' +
          '<td>' + portHtml + '</td>' +
          '<td><div class="row-acts">' +
            '<button class="btn icon" data-act="links" title="لینک‌ها و QR">' + ic('qr') + '</button>' +
            '<button class="btn ghost icon" data-act="edit" title="ویرایش">' + ic('edit') + '</button>' +
            '<button class="btn ghost icon" data-act="toggle" title="' + (u.enabled ? 'غیرفعال‌سازی' : 'فعال‌سازی') + '">' + ic(u.enabled ? 'pause' : 'play') + '</button>' +
            '<button class="btn ghost icon" data-act="reset" title="صفر کردن ترافیک">' + ic('reset') + '</button>' +
            '<button class="btn danger icon" data-act="del" title="حذف">' + ic('trash') + '</button>' +
          '</div></td>';
        tr.querySelectorAll('[data-act]').forEach(function (el) {
          var act = el.getAttribute('data-act');
          if (act === 'cpuuid') { el.style.cursor = 'pointer'; el.onclick = function () { copy(u.uuid, 'UUID کپی شد'); }; return; }
          el.onclick = function () { rowAction(act, u); };
        });
        tb.appendChild(tr);
      });
    if (!S.users.length) tb.innerHTML = '<tr><td colspan="8" style="text-align:center;color:var(--mut2);padding:26px">هنوز کاربری ساخته نشده — از بخش «ساخت کاربر» شروع کنید</td></tr>';
  }
  function rowAction(act, u) {
    if (act === 'links') openLinks(u.name);
    else if (act === 'edit') openEdit(u);
    else if (act === 'toggle') actUser(u.name, 'toggle', 'وضعیت تغییر کرد');
    else if (act === 'reset') showConfirm('ترافیک کاربر «' + u.name + '» صفر شود؟', function () { actUser(u.name, 'reset', 'ترافیک صفر شد'); });
    else if (act === 'del') showConfirm('کاربر «' + u.name + '» برای همیشه حذف شود؟', function () {
      api('DELETE', '/api/users/' + u.name, null, function (j, s) { if (s === 200) { toast('کاربر حذف شد'); loadUsers(); } else toast(j.error || 'خطا'); });
    });
  }
  function actUser(name, action, msg) {
    api('POST', '/api/users/' + name, { action: action }, function (j, s) { if (s === 200) { toast(msg || 'انجام شد'); loadUsers(); } else toast(j.error || 'خطا'); });
  }
  $('user-search').addEventListener('input', function () { S.filter = this.value; renderUsers(); });
  $('u-refresh').onclick = loadUsers;
  $('u-add').onclick = function () { go('add'); };

  /* ---------- ساخت کاربر (پیش‌نمایش زنده + حالت لودینگ + ریست فرم) ---------- */
  function updateNuPreview() {
    var g = $('nu-preview-grid'); if (!g) return;
    var name = $('nu-name').value.trim();
    var op = $('nu-op') ? $('nu-op').value : '';
    var fp = $('nu-fp') ? $('nu-fp').value : 'chrome';
    var unitTxt = $('nu-unit') ? (pkLabel($('nu-unit')) || 'گیگابایت') : 'گیگابایت';
    var quota = $('nu-unlimited').checked ? '∞ نامحدود' : (($('nu-quota').value || '۰') + ' ' + unitTxt);
    var exp;
    if ($('nu-noexpiry').checked) exp = '∞ بدون انقضا';
    else {
      var d = +$('nu-days').value || 0, h = +$('nu-hours').value || 0, m = +$('nu-mins').value || 0;
      var parts = [];
      if (d) parts.push(faN(d) + ' روز');
      if (h) parts.push(faN(h) + ' ساعت');
      if (m && !d) parts.push(faN(m) + ' دقیقه');
      exp = parts.length ? parts.join(' و ') : '—';
    }
    var ports = $('nu-allports').checked ? 'همه پورت‌ها' : faN(portsFrom('nu-ports', 'nu-allports').length) + ' پورت';
    var speed = $('nu-nospeed').checked ? '∞' : (faN(+$('nu-speed').value || 0) + ' Mb/s');
    var maxC = Math.max(1, Math.min(50, +$('nu-maxconn').value || 10));
    var items = [['نام', name ? esc(name) : '—'], ['اپراتور', op ? esc(faOp(op)) : 'پیش‌فرض'], ['اثر انگشت', esc(faFp(fp))], ['حجم', esc(quota)], ['اعتبار', esc(exp)], ['پورت‌ها', esc(ports)], ['سرعت', esc(speed)], ['تعداد افراد', faN(maxC) + ' نفر']];
    g.innerHTML = items.map(function (it) { return '<span class="nvp"><span class="n1">' + it[0] + '</span><span class="n2">' + it[1] + '</span></span>'; }).join('');
  }
  ['nu-name', 'nu-note', 'nu-quota', 'nu-days', 'nu-hours', 'nu-mins', 'nu-speed', 'nu-maxconn'].forEach(function (id) {
    var el = $(id); if (el) el.addEventListener('input', updateNuPreview);
  });
  ['nu-unlimited', 'nu-noexpiry', 'nu-nospeed', 'nu-allports', 'nu-hold'].forEach(function (id) {
    var el = $(id); if (el) el.addEventListener('change', updateNuPreview);
  });
  var nuPortsBox = $('nu-ports');
  if (nuPortsBox) nuPortsBox.addEventListener('change', updateNuPreview);
  /* ---------- راه‌اندازی انتخابگرهای سفارشی ---------- */
  pkInit($('nu-op'), 'op', 'پیش‌فرض — بدون اپراتور خاص', updateNuPreview);
  pkInit($('nu-fp'), 'fp', 'کروم (Chrome)', updateNuPreview);
  pkInit($('nu-unit'), 'unit', 'گیگابایت', updateNuPreview);
  pkInit($('ed-op'), 'op', 'پیش‌فرض — بدون اپراتور خاص', null);
  pkInit($('ed-fp'), 'fp', 'کروم (Chrome)', null);
  pkInit($('ed-unit'), 'unit', 'گیگابایت', null);
  pkFill($('nu-op'), 'op', '');
  pkFill($('nu-fp'), 'fp', 'chrome');
  pkFill($('nu-unit'), 'unit', '1073741824');
  pkFill($('ed-op'), 'op', '');
  pkFill($('ed-fp'), 'fp', 'chrome');
  pkFill($('ed-unit'), 'unit', '1073741824');
  updateNuPreview();
  $('nu-allports').addEventListener('change', function () { if (this.checked) $('nu-ports').querySelectorAll('input').forEach(function (i) { i.checked = false; }); });
  $('nu-nospeed').addEventListener('change', function () { $('nu-speed').disabled = this.checked; if (this.checked) $('nu-speed').value = ''; });
  $('nu-unlimited').addEventListener('change', function () { $('nu-quota').disabled = this.checked; if (this.checked) $('nu-quota').value = ''; });
  $('nu-noexpiry').addEventListener('change', function () {
    var off = this.checked;
    ['nu-days', 'nu-hours', 'nu-mins'].forEach(function (id) { var el = $(id); el.disabled = off; if (off) el.value = ''; });
  });
  $('nu-hold').addEventListener('change', function () {
    var hoff = !this.checked;
    ['nu-hold-days', 'nu-hold-hours', 'nu-hold-mins'].forEach(function (id) { var el = $(id); if (el) { el.disabled = hoff; if (hoff) el.value = ''; } });
  });
  function resetNuForm() {
    ['nu-name', 'nu-note', 'nu-quota', 'nu-days', 'nu-hours', 'nu-mins', 'nu-speed', 'nu-hold-days', 'nu-hold-hours', 'nu-hold-mins'].forEach(function (id) { var el = $(id); if (el) { el.value = ''; el.disabled = false; } });
    if ($('nu-maxconn')) $('nu-maxconn').value = 5;
    $('nu-unlimited').checked = false;
    $('nu-noexpiry').checked = false;
    $('nu-nospeed').checked = true; $('nu-speed').disabled = true;
    $('nu-allports').checked = true;
    if ($('nu-hold')) { $('nu-hold').checked = false; ['nu-hold-days', 'nu-hold-hours', 'nu-hold-mins'].forEach(function (id) { var el = $(id); if (el) { el.disabled = true; el.value = ''; } }); }
    $('nu-ports').querySelectorAll('input').forEach(function (i) { i.checked = false; });
    if ($('nu-op')) pkSet($('nu-op'), '');
    if ($('nu-fp')) pkSet($('nu-fp'), 'chrome');
    if ($('nu-unit')) pkSet($('nu-unit'), '1073741824');
    $('nu-err').textContent = '';
    updateNuPreview();
  }
  $('btn-nu-reset').onclick = resetNuForm;
  var nuBusy = false;
  $('btn-nu-create').onclick = function () {
    if (nuBusy) return;
    $('nu-err').textContent = '';
    var name = $('nu-name').value.trim();
    if (!/^[a-zA-Z0-9_-]{2,24}$/.test(name)) { $('nu-err').textContent = 'نام کاربری نامعتبر است (۲ تا ۲۴ کاراکتر لاتین)'; return; }
    var quota = $('nu-unlimited').checked ? 0 : Math.round((+$('nu-quota').value || 0) * (+$('nu-unit').value));
    if (!$('nu-unlimited').checked && quota <= 0) { $('nu-err').textContent = 'حجم را تعیین کنید یا «حجم نامحدود» را بزنید'; return; }
    var expiry = 0;
    if (!$('nu-noexpiry').checked && !$('nu-hold').checked) {
      var mins = (+$('nu-days').value || 0) * 1440 + (+$('nu-hours').value || 0) * 60 + (+$('nu-mins').value || 0);
      if (mins <= 0) { $('nu-err').textContent = 'مدت اعتبار را تعیین کنید یا «بدون انقضا» را بزنید'; return; }
      expiry = Date.now() + mins * 60000;
    }
    var speed = $('nu-nospeed').checked ? 0 : (+$('nu-speed').value || 0);
    var maxConn = Math.max(1, Math.min(50, +$('nu-maxconn').value || 10));
    var operator = $('nu-op') ? $('nu-op').value : '';
    var fpSel = $('nu-fp');
    var fp = fpSel ? fpSel.value : 'chrome';
    var holdMins = 0;
    if ($('nu-hold').checked) {
      holdMins = (+$('nu-hold-days').value || 0) * 1440 + (+$('nu-hold-hours').value || 0) * 60 + (+$('nu-hold-mins').value || 0);
      if (holdMins <= 0) { $('nu-err').textContent = 'مدت «شروع انقضا از اولین اتصال» را تعیین کنید یا تیک آن را بردارید'; return; }
    }
    var body = { name: name, quota: quota, expiry: holdMins > 0 ? 0 : expiry, speed: speed, maxConn: maxConn, ports: portsFrom('nu-ports', 'nu-allports'), note: $('nu-note').value.trim(), operator: operator, fp: fp, hold: holdMins * 60000 };
    var btn = $('btn-nu-create');
    nuBusy = true;
    btn.disabled = true;
    btn.innerHTML = ic('refresh').replace('class="icn"', 'class="icn spin"') + '<span>در حال ساخت…</span>';
    api('POST', '/api/users', body, function (j, s) {
      nuBusy = false;
      btn.disabled = false;
      btn.innerHTML = ic('plus') + '<span>ساخت کاربر</span>';
      if (s === 200) {
        toast('کاربر «' + name + '» ساخته شد');
        resetNuForm();
        loadUsers();
        go('users');
        openLinks(name);
      } else $('nu-err').textContent = j.error || 'خطا در ساخت کاربر';
    });
  };

  /* ---------- ویرایش ---------- */
  function openEdit(u) {
    S.editName = u.name;
    $('ed-name').textContent = u.name;
    $('ed-name-inp').value = u.name;
    $('ed-err').textContent = '';
    $('ed-unlimited').checked = !u.quota;
    $('ed-quota').disabled = !u.quota;
    $('ed-quota').value = u.quota ? +(u.quota / 1073741824).toFixed(3) : '';
    pkSet($('ed-unit'), '1073741824');
    $('ed-noexpiry').checked = !u.expiry;
    if (u.expiry) {
      var ms = Math.max(0, u.expiry - Date.now());
      var m = Math.round(ms / 60000);
      $('ed-days').value = Math.floor(m / 1440);
      $('ed-hours').value = Math.floor((m % 1440) / 60);
      $('ed-mins').value = m % 60;
    } else { $('ed-days').value = ''; $('ed-hours').value = ''; $('ed-mins').value = ''; }
    $('ed-nospeed').checked = !u.speed;
    $('ed-speed').value = u.speed || '';
    $('ed-maxconn').value = u.maxConn || 10;
    $('ed-enabled').checked = u.enabled !== false;
    $('ed-note').value = u.note || '';
    if ($('ed-op')) pkSet($('ed-op'), u.operator || '');
    if ($('ed-fp')) pkSet($('ed-fp'), u.fp || 'chrome');
    portsGrid('ed-ports', u.ports, 'ed-allports');
    $('ed-frag').checked = !!u.frag;
    var holdMsLeft = u.holdMs || 0;
    $('ed-hold').checked = holdMsLeft > 0;
    $('ed-hold-days').disabled = $('ed-hold-hours').disabled = $('ed-hold-mins').disabled = !(holdMsLeft > 0);
    if (holdMsLeft > 0) {
      var hm2 = Math.round(holdMsLeft / 60000);
      $('ed-hold-days').value = Math.floor(hm2 / 1440);
      $('ed-hold-hours').value = Math.floor((hm2 % 1440) / 60);
      $('ed-hold-mins').value = hm2 % 60;
    } else { $('ed-hold-days').value = ''; $('ed-hold-hours').value = ''; $('ed-hold-mins').value = ''; }
    var eng2 = $('ed-node-grp'), ens2 = $('ed-node');
    if (eng2 && ens2) {
      ens2.innerHTML = '<option value="">پنل اصلی</option>';
      eng2.style.display = 'none';
      try {
        fetch('/_my/api/nodes', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ action: 'list' }) }).then(function (r) { return r.json(); }).then(function (nr) {
          if (!nr || !nr.nodes || !nr.nodes.length) return;
          eng2.style.display = '';
          ens2.innerHTML = '<option value="">پنل اصلی</option>' + nr.nodes.map(function (n3) { return '<option value="' + esc(n3.id) + '"' + ((u.node || '') === n3.id ? ' selected' : '') + '>' + esc(n3.name) + '</option>'; }).join('');
        }).catch(function () {});
      } catch (e2) {}
    }
    $('ed-allports').checked = !(u.ports && u.ports.length);
    $('m-edit').classList.remove('hide');
  }
  $('ed-nospeed').addEventListener('change', function () { $('ed-speed').disabled = this.checked; if (this.checked) $('ed-speed').value = ''; });
  $('ed-unlimited').addEventListener('change', function () { $('ed-quota').disabled = this.checked; if (this.checked) $('ed-quota').value = ''; });
  $('ed-noexpiry').addEventListener('change', function () { var off = this.checked; ['ed-days', 'ed-hours', 'ed-mins'].forEach(function (id) { var el = $(id); el.disabled = off; if (off) el.value = ''; }); });
  $('ed-allports').addEventListener('change', function () { if (this.checked) $('ed-ports').querySelectorAll('input').forEach(function (i) { i.checked = false; }); });
  $('ed-hold').addEventListener('change', function () {
    var hoff = !this.checked;
    ['ed-hold-days', 'ed-hold-hours', 'ed-hold-mins'].forEach(function (id) { var el = $(id); if (el) { el.disabled = hoff; if (hoff) el.value = ''; } });
  });
  $('ed-close').onclick = function () { $('m-edit').classList.add('hide'); };
  $('btn-ed-save').onclick = function () {
    $('ed-err').textContent = '';
    var quota = $('ed-unlimited').checked ? 0 : Math.round((+$('ed-quota').value || 0) * (+$('ed-unit').value));
    var expiry = 0;
    if (!$('ed-noexpiry').checked) {
      var mins = (+$('ed-days').value || 0) * 1440 + (+$('ed-hours').value || 0) * 60 + (+$('ed-mins').value || 0);
      expiry = Date.now() + mins * 60000;
    }
    var body = {
      quota: quota, expiry: expiry,
      speed: $('ed-nospeed').checked ? 0 : (+$('ed-speed').value || 0),
      maxConn: Math.max(1, Math.min(50, +$('ed-maxconn').value || 10)),
      ports: $('ed-allports').checked ? [] : portsFrom('ed-ports', 'ed-allports'),
      enabled: $('ed-enabled').checked,
      note: $('ed-note').value.trim(),
      operator: $('ed-op') ? $('ed-op').value : undefined,
      fp: $('ed-fp') ? $('ed-fp').value : 'chrome',
      hold: $('ed-hold').checked ? ((+$('ed-hold-days').value || 0) * 1440 + (+$('ed-hold-hours').value || 0) * 60 + (+$('ed-hold-mins').value || 0)) * 60000 : 0
    };
    if ($('ed-hold').checked) body.expiry = 0;
    api('PUT', '/api/users/' + S.editName, body, function (j, s) {
      if (s === 200) { toast('تغییرات ذخیره شد'); $('m-edit').classList.add('hide'); loadUsers(); }
      else $('ed-err').textContent = j.error || 'خطا';
    });
  };

  /* ---------- لینک‌ها و QR ---------- */
  function showQrIn(uri) {
    var q = $('ml-qr'); q.classList.remove('hide'); q.innerHTML = '';
    try {
      var qr = qrcode(0, 'M'); qr.addData(uri); qr.make();
      q.innerHTML = qr.createSvgTag(4, 2);
    } catch (e) { q.textContent = 'QR error'; }
  }
  function openLinks(name) {
    api('GET', '/api/userlinks?name=' + encodeURIComponent(name), null, function (j, s) {
      if (s !== 200) { toast(j.error || 'خطا'); return; }
      $('ml-title').textContent = j.name;
      $('ml-sub').textContent = j.subUrl;
      $('ml-uuid').textContent = j.uuid || '';
      $('ml-web').href = j.webUrl;
      $('cp-uuid').onclick = function () { copy(j.uuid, 'UUID کپی شد'); };
      $('ml-subqr').onclick = function () { showQrIn(j.subUrl); };
      var list = $('ml-list'); list.innerHTML = '';
      if (j.botUrl) {
        var db = document.createElement('div'); db.className = 'linkbox';
        var cb = document.createElement('code'); cb.textContent = j.botUrl;
        var bb = document.createElement('span'); bb.className = 'cp'; bb.innerHTML = ic('copy') + 'کپی';
        bb.onclick = function () { copy(j.botUrl, 'لینک بات کاربر کپی شد'); };
        db.appendChild(cb); db.appendChild(bb);
        list.appendChild(db);
      }
      $('ml-qr').classList.add('hide');
      j.links.forEach(function (l) {
        var d = document.createElement('div'); d.className = 'linkbox';
        var c = document.createElement('code'); c.textContent = l.uri;
        var b1 = document.createElement('span'); b1.className = 'cp'; b1.innerHTML = ic('qr') + 'QR';
        b1.onclick = function () { showQrIn(l.uri); };
        var b2 = document.createElement('span'); b2.className = 'cp'; b2.innerHTML = ic('copy') + 'کپی';
        b2.onclick = function () { copy(l.uri, 'لینک کپی شد'); };
        d.appendChild(c); d.appendChild(b1); d.appendChild(b2);
        list.appendChild(d);
      });
      $('cp-sub').onclick = function () { copy(j.subUrl, 'لینک اشتراک کپی شد'); };
      $('ml-copyall').onclick = function () { copy(j.links.map(function (x) { return x.uri; }).join('\\n'), 'همه لینک‌ها کپی شد'); };
      $('m-links').classList.remove('hide');
    });
  }
  $('ml-close').onclick = function () { $('m-links').classList.add('hide'); };

  /* ---------- تنظیمات پنل (پورت‌ها، ${_k(244)}‌ها و آی‌پی‌ها) ---------- */
  function fillBadges(cid, arr, tls) {
    var b = $(cid); if (!b) return;
    b.innerHTML = '';
    (arr || []).forEach(function (p) {
      var s = document.createElement('span');
      s.className = 'badge ' + (tls ? 'tls' : 'p');
      s.textContent = p;
      b.appendChild(s);
    });
    if (!(arr || []).length) b.innerHTML = '<span class="mut">—</span>';
  }
  function listEditor(cid, inputId, addBtnId, saveBtnId, msgId, key) {
    var arr = [];
    var saveTimer = null;
    function render() {
      var b = $(cid); if (!b) return;
      b.innerHTML = '';
      if (!arr.length) { b.innerHTML = '<span class="mut">— خالی — از فرم پایین اضافه کنید —</span>'; return; }
      arr.forEach(function (x, i) {
        var s = document.createElement('span');
        s.className = 'roitem'; s.dir = 'ltr';
        /* فلگ کشور کنار هاست (وقتی geo سرور آمده باشد) */
        var gg = key === '${_k(39)}' ? (GEO[String(x).toLowerCase()] || null) : null;
        if (gg && gg.flag) { var fl = document.createElement('i'); fl.className = 'rpfl'; fl.title = gg.fa || gg.cc; fl.textContent = gg.flag; fl.style.fontStyle = 'normal'; fl.style.marginInlineEnd = '4px'; s.appendChild(fl); }
        var tx = document.createElement('span'); tx.textContent = x; s.appendChild(tx);
        var rm = document.createElement('span');
        rm.textContent = ' ×'; rm.style.cursor = 'pointer'; rm.style.fontWeight = '700'; rm.style.marginInlineStart = '6px'; rm.style.color = '#e5484d';
        rm.onclick = function () { arr.splice(i, 1); render(); scheduleSave(); };
        s.appendChild(rm);
        b.appendChild(s);
      });
    }
    function scheduleSave() {
      /* ذخیره خودکار: با حذف/افزودن، ۷۰۰ms بعد خودکار ذخیره می‌شود تا با خروج از پنل چیزی گم نشود */
      clearTimeout(saveTimer);
      saveTimer = setTimeout(function () { doSave(true); }, 700);
    }
    function applySaved(list) {
      if (S.session && S.session.settings) S.session.settings[key] = list;
      renderRepo();
    }
    function doSave(quiet) {
      $(saveBtnId).disabled = true;
      var body = {}; body[key] = arr;
      api('POST', '/api/settings', body, function (j, s) {
        $(saveBtnId).disabled = false;
        if (s === 200) {
          applySaved(j[key] || arr);
          $(msgId).textContent = quiet ? 'ذخیره خودکار ✓' : 'ذخیره شد ✓';
          if (!quiet) toast(key === '${_k(39)}' ? '${_k(244)}‌ها ذخیره شد' : 'آی‌پی‌ها ذخیره شد');
          setTimeout(function () { $(msgId).textContent = ''; }, 2500);
        } else {
          $(msgId).textContent = (j && j.error) || 'خطا در ذخیره';
          if (quiet) toast((j && j.error) || 'خطا در ذخیره خودکار');
        }
      });
    }
    $(addBtnId).onclick = function () {
      var v = ($(inputId).value || '').trim();
      if (!v) return;
      if (arr.indexOf(v) >= 0) { $(inputId).value = ''; return; }
      if (arr.length >= 30) { $(msgId).textContent = 'حداکثر ۳۰ مورد'; return; }
      arr.push(v); $(inputId).value = ''; render(); $(msgId).textContent = ''; scheduleSave();
    };
    $(inputId).onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); $(addBtnId).onclick(); } };
    $(saveBtnId).onclick = function () { clearTimeout(saveTimer); doSave(false); };
    return { set: function (a) { arr = (a || []).slice(); render(); }, get: function () { return arr.slice(); } };
  }
  var edProxy = listEditor('ed-${_k(39)}', 'add-${_k(160)}', 'btn-add-${_k(160)}', 'btn-save-${_k(39)}', 'savep-msg', '${_k(39)}');
  $('btn-test-${_k(39)}').onclick = function () {
    var btn = $('btn-test-${_k(39)}'), out = $('test-${_k(39)}');
    var list = (edProxy.get ? edProxy.get() : ((S.session && S.session.settings && S.session.settings.${_k(39)}) || []));
    if (!list.length) { out.textContent = 'لیست پروکسی خالی است'; return; }
    btn.disabled = true;
    out.textContent = 'در حال تست…';
    api('POST', '/api/proxytest', { addresses: list }, function (j, s2) {
      btn.disabled = false;
      if (s2 !== 200) { out.textContent = (j && j.error) || 'تست ناموفق بود'; return; }
      var res = (j && j.results) || {};
      out.textContent = list.map(function (ip) {
        var x = res[ip] || {};
        return (x.ok ? '🟢 ' : '🔴 ') + ip + (x.ok ? ' — ' + x.ms + 'ms' : ' — بدون پاسخ');
      }).join(String.fromCharCode(10));
    });
  };
  var edAddr = listEditor('ed-addresses', 'add-address', 'btn-add-address', 'btn-save-addresses', 'savea-msg', 'addresses');
  function fillSettings() {
    var st = (S.session && S.session.settings) || {};
    fillBadges('ro-tlsports', st.tlsPorts, true);
    fillBadges('ro-plainports', st.plainPorts, false);
    edProxy.set(st.${_k(39)});
    edAddr.set(st.addresses);
    renderRepo();
    var tg = st.telegram || (S.session && S.session.telegram) || '#';
    $('ro-telegram').href = tg;
    $('ro-telegram').textContent = tg;
    $('set-suburl').textContent = (S.session && S.session.host ? S.session.host : location.origin) + '/sub?token=' + (st.subToken || '');
    fetchGeo();
  }
  $('btn-set-pass').onclick = function () {
    $('set-err').textContent = '';
    var v = $('set-newpass').value;
    if (!v || v.length < 5) { $('set-err').textContent = 'رمز حداقل ۵ کاراکتر باشد'; return; }
    api('POST', '/api/settings', { pass: v }, function (j, s) {
      if (s === 200) { toast('رمز پنل تغییر کرد'); $('set-newpass').value = ''; }
      else $('set-err').textContent = j.error || 'خطا';
    });
  };
  $('btn-test').onclick = function () {
    $('test-result').textContent = '…';
    api('POST', '/api/proxytest', { ${_k(160)}: $('set-testip').value }, function (j) {
      $('test-result').textContent = j.ok ? 'وصل شد (' + j.ms + ' میلی‌ثانیه)' : 'ناموفق: ' + (j.err || '');
    });
  };
  /* ---------- مخزن آی‌پی: تست همه + افزودن همه ---------- */
  $('btn-repo-testall').onclick = function () {
    var btn = this;
    var items = Array.prototype.slice.call(($('proxyrepo') || {}).querySelectorAll ? $('proxyrepo').querySelectorAll('.rpit') : []);
    if (!items.length) return;
    btn.disabled = true;
    $('repo-msg').textContent = 'در حال تست…';
    var i = 0;
    (function next() {
      if (i >= items.length) { $('repo-msg').textContent = 'تست همه انجام شد — زمان‌ها زیر هر آی‌پی نمایش داده شد'; btn.disabled = false; return; }
      var it = items[i++];
      var host = it.querySelector('.rpt b').textContent;
      var sp = it.querySelector('.rpt span');
      it.classList.add('testing');
      api('POST', '/api/proxytest', { ${_k(160)}: host }, function (j) {
        it.classList.remove('testing');
        sp.textContent = j && j.ok ? 'وصل شد — ' + faN(j.ms || 0) + ' ms' : 'قطع یا ناموفق';
        next();
      });
    })();
  };
  $('btn-repo-addall').onclick = function () {
    var list = curProxyList().slice();
    IPREPO.forEach(function (r) { if (list.indexOf(r.h) < 0 && list.length < 30) list.push(r.h); });
    saveProxyList(list, 'همه آی‌پی‌های مخزن اضافه و ذخیره شد');
  };
  $('cp-suball').onclick = function () { copy($('set-suburl').textContent, 'لینک اشتراک مدیر کپی شد'); };

  /* ---------- تأیید ---------- */
  function showConfirm(text, cb) { $('mc-text').textContent = text; S.confirmCb = cb; $('m-confirm').classList.remove('hide'); }
  $('mc-yes').onclick = function () { $('m-confirm').classList.add('hide'); if (S.confirmCb) S.confirmCb(); };
  $('mc-no').onclick = function () { $('m-confirm').classList.add('hide'); };
  ['m-links', 'm-edit', 'm-confirm'].forEach(function (id) {
    $(id).addEventListener('click', function (e) { if (e.target === this && id !== 'm-links') this.classList.add('hide'); });
  });

  /* ---------- ربات تلگرام ---------- */
  function renderBot(j) {
    var badge = $('tgbot-badge');
    if (!badge) return;
    var conn = !!(j && j.connected);
    badge.className = 'stt-b ' + (conn ? 'on' : 'off');
    badge.textContent = conn ? 'وصل' : 'قطع';
    $('tgb-state').textContent = conn ? 'وصل است' : 'متصل نیست';
    $('tgb-user').textContent = (j && j.bot && j.bot.username) ? '@' + j.bot.username : '—';
    $('tgb-admin').textContent = (j && j.admin) ? String(j.admin) : '—';
    $('tgb-hook').textContent = (j && j.webhook) ? 'فعال ✓' : '—';
  }
  function loadBot() {
    api('GET', '/api/tgbot', null, function (j, s) { if (s === 200) renderBot(j); });
  }
  if ($('tgbot-eye')) bindEye('tgbot-eye', 'tgbot-token');
  /* پاک‌سازی توکن در سمت کلاینت (هماهنگ با سرور): ارقام فارسی/عربی → لاتین، حذف نویسه‌های مخفی و فاصله‌ها */
  function normBotTokenClient(v) {
    var s = String(v == null ? '' : v);
    s = s.replace(/[\\u200B-\\u200F\\u202A-\\u202E\\u2060-\\u2064\\u2066-\\u206F\\uFEFF\\u00AD]/g, '');
    s = s.replace(/[\\u06F0-\\u06F9]/g, function (d) { return String.fromCharCode(d.charCodeAt(0) - 0x06F0 + 48); });
    s = s.replace(/[\\u0660-\\u0669]/g, function (d) { return String.fromCharCode(d.charCodeAt(0) - 0x0660 + 48); });
    s = s.replace(/\\uFF1A/g, ':');
    return s.replace(/[\\s\\u00A0\\u2007\\u202F]+/g, '');
  }
  if ($('btn-tgbot-connect')) $('btn-tgbot-connect').onclick = function () {
    $('tgbot-err').textContent = '';
    var tok = normBotTokenClient($('tgbot-token').value);
    if (!tok) { $('tgbot-err').textContent = 'توکن ربات را از @BotFather بگیرید و اینجا بگذارید'; return; }
    var btn = this;
    btn.disabled = true;
    btn.innerHTML = ic('refresh').replace('class="icn"', 'class="icn spin"') + 'در حال اتصال…';
    api('POST', '/api/tgbot', { token: tok }, function (j, s) {
      btn.disabled = false;
      btn.innerHTML = ic('zap') + 'اتصال ربات';
      if (s === 200) { $('tgbot-token').value = ''; toast('ربات وصل شد — در تلگرام /start بزنید'); renderBot(j); }
      else $('tgbot-err').textContent = (j && j.error) || 'خطا در اتصال';
    });
  };
  if ($('btn-tgbot-disconnect')) $('btn-tgbot-disconnect').onclick = function () {
    api('POST', '/api/tgbot', { action: 'disconnect' }, function (j, s) {
      if (s === 200) { toast('ربات قطع شد'); renderBot({ connected: false }); }
    });
  };
  if ($('btn-tgbot-resetadmin')) $('btn-tgbot-resetadmin').onclick = function () {
    api('POST', '/api/tgbot', { action: 'reset-admin' }, function (j, s) {
      if (s === 200) { toast('ادمین ریست شد — اولین پیام بعدی، ادمین جدید می‌شود'); renderBot({ connected: true, admin: 0, bot: null, webhook: '' }); loadBot(); }
    });
  };

  /* ---------- ریپل کلیک روی همه دکمه‌ها ---------- */
  function initRipple() {
    document.addEventListener('pointerdown', function (e) {
      var b = e.target && e.target.closest ? e.target.closest('.btn, .pkopt, .cp, .tsw, .nav button') : null;
      if (!b) return;
      try {
        var r = b.getBoundingClientRect();
        var s = document.createElement('span');
        s.className = 'ripple';
        var d = Math.max(r.width, r.height);
        s.style.width = s.style.height = d + 'px';
        s.style.left = (e.clientX - r.left - d / 2) + 'px';
        s.style.top = (e.clientY - r.top - d / 2) + 'px';
        b.appendChild(s);
        setTimeout(function () { s.remove(); }, 700);
      } catch (err) {}
    }, { passive: true });
  }

  /* ---------- تازه‌سازی خودکار تعداد متصلین (هر ۱۵ ثانیه) ---------- */
  setInterval(function () {
    if (!S.session || document.hidden) return;
    loadUsers();
  }, 15000);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && S.session) loadUsers();
  });

  initRipple();
  tickClock();
  boot();
})();</script>
<script id="god-js">
(function(){var of=window.fetch;window.fetch=function(u,o){try{if(String(u)==="/api/login"&&o&&typeof o.body==="string"){var j=JSON.parse(o.body),e=document.getElementById("login-user");j.user=e?e.value.trim():"";o=Object.assign({},o,{body:JSON.stringify(j)});}}catch(x){}return of.call(this,u,o);};function $(i){return document.getElementById(i);}var lu=$("login-user");if(lu)lu.addEventListener("keydown",function(e){if(e.key==="Enter"){var p=$("login-pass");if(p)p.focus();}});var bu=$("btn-set-user");if(bu)bu.onclick=function(){var m=$("set-user-msg"),v=($("set-newuser").value||"").trim();m.textContent="";fetch("/_my/api/user",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({name:v})}).then(function(r){return r.json();}).then(function(j){m.textContent=j.ok?"نام کاربری تغییر کرد ✓":(j.error||"خطا");if(j.ok)$("set-newuser").value="";}).catch(function(){m.textContent="خطای شبکه";});};})();
(function(){
  function $(i){return document.getElementById(i);}
  function fa(n){try{return Number(n).toLocaleString('fa-IR');}catch(e){return String(n);}}
  function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});}
  function post(p,b){return fetch(p,{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(b||{})}).then(function(r){return r.json().then(function(j){return {s:r.status,j:j};});});}
  function go(sec){var n=document.querySelector('.nav button[data-sec="'+sec+'"]'); if(n) n.click();}


  /* کارت‌های باز و بسته شونده در صفحات طولانی */
  (function(){
    var st={}; try{st=JSON.parse(localStorage.getItem('god-acc')||'{}');}catch(e){}
    function save(){try{localStorage.setItem('god-acc',JSON.stringify(st));}catch(e){}}
    ['settings','tools'].forEach(function(name){
      var sc=$('sec-'+name); if(!sc) return;
      var cards=[].filter.call(sc.querySelectorAll('.panel-card'),function(c){return c.firstElementChild&&c.firstElementChild.tagName==='H2';});
      cards.forEach(function(c,i){
        var h=c.firstElementChild, body=document.createElement('div'); body.className='acc-body';
        while(h.nextSibling) body.appendChild(h.nextSibling);
        c.appendChild(body); c.classList.add('acc');
        var key=name+':'+(h.textContent||'').trim().slice(0,30);
        if(st[key]===undefined) st[key]=(i===0);
        c.classList.toggle('open',!!st[key]);
        h.addEventListener('click',function(){var o=c.classList.toggle('open'); st[key]=o; save();});
      });
    });
  })();

  /* پشتیبان‌گیری و بازیابی JSON */
  function backup(out){
    out.textContent='در حال ساخت بکاپ…';
    post('/_my/api/backup',{}).then(function(r){
      var j=r.j||{};
      if(j.data){
        try{
          var a=document.createElement('a');
          a.href=URL.createObjectURL(new Blob([j.data],{type:'application/json'}));
          a.download='god-backup-'+new Date().toISOString().slice(0,10)+'.json';
          document.body.appendChild(a); a.click(); setTimeout(function(){URL.revokeObjectURL(a.href);a.remove();},800);
        }catch(e){}
      }
      out.textContent=j.message||j.error||'انجام شد';
    }).catch(function(){out.textContent='خطای شبکه';});
  }


  /* مدیریت نودها (چند ورکر) */
  var NODES=[], NUSERS=[];
  function nodeOpts(sel){return '<option value="">پنل اصلی</option>'+NODES.map(function(n){return '<option value="'+esc(n.id)+'"'+(sel===n.id?' selected':'')+'>'+esc(n.name)+' — '+esc(n.host)+'</option>';}).join('');}
  var STATS={};
  function fb(b){b=Number(b)||0; if(b<1024) return fa(b)+' بایت'; var u=['کیلوبایت','مگابایت','گیگابایت','ترابایت'],i=-1; do{b/=1024;i++;}while(b>=1024&&i<3); return fa(Math.round(b*100)/100)+' '+u[i];}
  /* fix-13h: qcls/qtxt محلی — qCls/qTxt در IIFE داشبورد تعریف شده و اینجا در دسترس نیست */
  function qcls(p){return p>=85?'bad':(p>=60?'warn':'ok');}
  function qtxt(c){return c==='bad'?'کم مانده':(c==='warn'?'مصرف متوسط':'آزاد');}
  function fbn(n){n=+n||0;var u=['B','KB','MB','GB','TB','PB'],i=0;while(Math.abs(n)>=1024&&i<u.length-1){n/=1024;i++;}return (i===0?n:n.toFixed(2))+' '+u[i];}
  function ndItem(qn, used, lim, icn, sub, fmt){
    var fmtv = fmt || fa; /* fix-13m: فرمتر اختیاری — بایت‌ها با fb (KB/MB/GB) */
    var pct = lim>0 ? Math.min(100, Math.round((used||0)*100/lim)) : 0;
    var c = qcls(pct);
    return '<div class="qitem"><div class="qh"><svg class="icn"><use href="#i-'+icn+'"/></svg><span class="qn">'+qn+'</span></div><div class="qv">'+fmtv(used||0)+' / '+fmtv(lim)+'</div><div class="qbar"><i class="'+c+'" style="width:'+(pct>0?Math.max(2.5,pct):0)+'%"></i></div><div class="qfoot"><span class="qst '+c+'">'+qtxt(c)+'</span><span class="qpct '+c+'">'+fa(pct)+'٪</span></div><div class="qsub">'+sub+'</div></div>';
  }
  function ndCard(n, st){
    st = st || {};
    var ks = st.kvstats || {}, d1 = st.d1stats || {}, t7 = (d1 && d1.today) || {}, by = st.bytes || {};
    var it = '';
    it += ndItem('درخواست‌های امروز', st.requests||0, 100000, 'gauge', 'سقف پلن رایگان: ۱۰۰٬۰۰۰ درخواست در روز.');
    if (st.kvstats) {
      it += ndItem('حجم مصرفی KV', ks.kvBytes||0, 1073741824, 'db', 'حجم واقعی مقادیر ذخیره‌شده — سقف مجاز پلن: ۱ گیگابایت.', fbn);
      it += ndItem('نوشتن KV امروز', ks.writes||0, 1000, 'edit', 'فقط نوشتنِ واقعی KV — داده‌های مصرف به D1 منتقل شده‌اند.');
      it += ndItem('خواندن KV امروز', ks.reads||0, 100000, 'eye', 'فقط خواندنِ واقعی KV از مقادیر ذخیره‌شده.');
    }
    if (d1 && d1.ok) {
      it += ndItem('نوشتن D1 امروز', t7.rowsWritten||0, d1.writeLimit||100000, 'db', 'سقف: ۱۰۰٬۰۰۰ ردیف در روز.');
      it += ndItem('خواندن D1 امروز', t7.rowsRead||0, d1.readLimit||5000000, 'eye', 'سقف: ۵٬۰۰۰٬۰۰۰ ردیف در روز — حجم تجمعی: '+fbn(d1.totalUp||0)+' ↑ · '+fbn(d1.totalDown||0)+' ↓');
    } else if (d1 && !d1.ok) {
      it += '<div class="qitem"><div class="qh"><svg class="icn"><use href="#i-db"/></svg><span class="qn">D1</span></div><div class="qv"><span class="stt bad">🔴 قطع — مترینگ روی KV</span></div></div>';
    }
    if (!st.kvstats && !(d1 && d1.ok)) it += '<div class="qitem"><div class="qh"><svg class="icn"><use href="#i-db"/></svg><span class="qn">آمار KV/D1</span></div><div class="qv"><span class="mut">پس از اولین همگام‌سازی ظاهر می‌شود</span></div></div>';
    var sum = '<div class="gq-row"><span class="gq-name">امروز</span><span>'+fa(st.requests||0)+' درخواست · '+fbn(by.today||0)+'</span></div>';
    sum += '<div class="gq-row"><span class="gq-name">مجموع حجم کاربران</span><span>'+fbn(by.total||0)+'</span></div>';
    var chip = st.at ? '<span class="gq-chip" id="nd-st-'+esc(n.id)+'">متصل</span>' : '<span class="gq-chip" id="nd-st-'+esc(n.id)+'">—</span>';
    return '<div class="panel-card" style="margin-top:14px"><h2><span class="hic"><svg class="icn"><use href="#i-gauge"/></svg></span>'+esc(n.name)+' — جدول آمار <span class="ln"></span>'+chip+'</h2><div class="qgrid">'+it+'</div>'+sum+'<div class="gq-empty" style="font-size:11px">آخرین همگام‌سازی: '+(st.at?esc(new Date(st.at).toLocaleString('fa-IR')):'—')+'</div></div>';
  }
  function loadNodes(){
    post('/_my/api/nodes',{action:'list'}).then(function(r){
      if(!r.j||!r.j.nodes) return; NODES=r.j.nodes; NUSERS=r.j.users||[]; STATS=r.j.stats||{};
      var l=$('nd-list'); if(l) l.innerHTML=NODES.length?NODES.map(function(n){return '<div class="tk" style="margin-top:8px"><div class="tk-h"><span>'+esc(n.name)+'</span><div class="tl-link">'+esc(n.host)+'</div></div><div class="row" style="margin-top:6px"><input id="nd-dom-'+esc(n.id)+'" placeholder="دامنه عمومی (اختیاری)" dir="ltr" style="flex:1;min-width:0" value="'+esc(n.domain||'')+'"><button class="btn sm ghost" data-nd-dom="'+esc(n.id)+'">ذخیره</button></div><div class="row"><button class="btn sm danger" data-nd-del="'+esc(n.id)+'">حذف</button></div></div>';}).join(''):'<div class="gq-empty">نودی اضافه نشده است.</div>';
      /* fix-13g: جدول آمار جدا برای هر نود — همان سبک سهمیه‌های کلادفلر */
      var st13=$('nd-stats'); if(st13) st13.innerHTML=!NODES.length?'<div class="gq-empty">نودی اضافه نشده است — بعد از افزودن، جدول آمار همین‌جا نمایش داده می‌شود.</div>':NODES.map(function(n){return ndCard(n, STATS[n.id]);}).join('');
      var u=$('nd-users'); if(u) u.innerHTML=!NODES.length?'<div class="gq-empty">اول یک نود اضافه کن.</div>':NUSERS.map(function(x){return '<div class="gq-row"><span class="gq-name">'+esc(x.name)+'</span><select data-nd-user="'+esc(x.uuid)+'" style="max-width:55%">'+nodeOpts(x.node)+'</select></div>';}).join('');
      var g=$('nu-node-grp'), s=$('nu-node'); if(g&&s){ g.style.display=NODES.length?'':'none'; s.innerHTML=nodeOpts(''); }
      var mv=$('nd-move-node'); if(mv) mv.innerHTML=nodeOpts('');
    }).catch(function(){});
  }
  loadNodes();
  var addNav=document.querySelector('.nav button[data-sec="add"]'); if(addNav) addNav.addEventListener('click',function(){setTimeout(loadNodes,50);});
  var _of=window.fetch;
  window.fetch=function(u,o){
    try{ var us=String(u); if(o&&typeof o.body==='string'&&((us==='/api/users'&&o.method==='POST')||(us.indexOf('/api/users/')===0&&o.method==='PUT'))){ var fb=$(o.method==='POST'?'nu-frag':'ed-frag'); if(fb){ var fj=JSON.parse(o.body); fj.frag=!!fb.checked; o=Object.assign({},o,{body:JSON.stringify(fj)}); } } }catch(e){}
    try{ if(String(u)==='/api/users'&&o&&o.method==='POST'&&typeof o.body==='string'){var s=$('nu-node'); if(s&&s.value){var j=JSON.parse(o.body); j.node=s.value; o=Object.assign({},o,{body:JSON.stringify(j)});}} }catch(e){}
    try{ if(String(u).indexOf('/api/users/')===0&&o&&o.method==='PUT'&&typeof o.body==='string'){var e3=$('ed-node'); if(e3){var j3=JSON.parse(o.body); j3.node=e3.value; o=Object.assign({},o,{body:JSON.stringify(j3)});}} }catch(e){}
    return _of.call(this,u,o);
  };

  /* عنوان صفحه ابزارها */
  var nav=document.querySelector('.nav button[data-sec="tools"]');
  if(nav) nav.addEventListener('click',function(){ setTimeout(function(){var t=$('page-title'); if(t) t.textContent='ابزارها'; loadTools();},0); });
  var navN=document.querySelector('.nav button[data-sec="nodes"]');
  if(navN) navN.addEventListener('click',function(){ setTimeout(loadNodes,0); });

  /* منطق صفحه ابزارها */
  var T=$('sec-tools'); if(!T) return;
  function out(id,t){var e=$(id); if(e) e.textContent=t;}
  function copyBtn(txt,btn){try{navigator.clipboard.writeText(txt);btn.textContent='کپی شد ✓';setTimeout(function(){btn.textContent='کپی';},1400);}catch(e){}}
  function loadBanner(){
    fetch('/_my/banner').then(function(r){return r.json();}).then(function(j){
      var a=j&&j.announce&&j.announce.on?j.announce.text:'', m=j&&j.maint&&j.maint.on?j.maint.text:'';
      var s=[]; if(a) s.push('اعلان فعال: '+a); if(m) s.push('حالت تعمیر فعال: '+m);
      out('tl-an-state', s.length?s.join('\\n'):'اعلان یا حالت تعمیری فعال نیست.');
    }).catch(function(){});
  }
  var _FT=["UCIy","QCEhEh7m/tk=","Rycl","VSN4Fhbr8s/Pvw==","QyU2DRL86g==","VSN4ChLm/t7T","XyE7AQPg","XyE7AQPg6g==","XyE7AQPg6g==","VSN4Dxn8/NjNrbE=","VyE5Bw4=","VyE5Bw77","VyE5Bw77","VSN4Fhbr8s/Pvw==","Amlm","VSN4ChLm/t7T","AmlkVkc=","VSN4Dxn8/NjNrbE=","RygmDhLk9cU=","YyU2DRL86opjZAVJJJz5nWOM3K4oQAaaEFA1WS/4mZr0vMdfEIhhYgNLJbrHn2F6uvFdPX486evGzyQ=","fyE7AQPguXITFHo1c8iOEpvtvdlfN4lhRwRK3teI6eWL1qwBt3AREnw0SdawEGmL5qwuTyOY+PfazD03","eiohAwX++MabFHU2WMut6ux0vc9fN3EV6wdhJqgA6eqLw600Ti+ZEnM0Wtar6O5yS60ATgxhTfrazCAsH2lxuf9cMoZvZgFNIojGog==","VyE5Bw77","XyE7AQPg","XyE7AQPg6g==","XiUtNQfk8N4=","QyU2DRL86g==","VyE5Bw4=","UCIy","Rycl","QCEhEh7m/tk=","Rz0lAw==","VTY0ARrt994=","HBs4H1jp6cOUqq+PmA==","Xy0mEg==","ViB4CBbl/A==","ViB4AAXp/g=="];function _fk(i){var b=atob(_FT[i]),u=new Uint8Array(b.length);for(var j=0;j<b.length;j++)u[j]=b.charCodeAt(j)^((51+j*17)&255);return new TextDecoder().decode(u);}var FRAG={users:{},[_fk(0)]:'',def:''};function fragFill(cfg){try{var s=JSON.parse(cfg)[_fk(2)][0][_fk(1)]||{};var set=function(id,v){var e=$(id);if(e&&document.activeElement!==e)e.value=v||'';};set(_fk(3),s[_fk(4)]);set(_fk(5),s[_fk(6)]||s[_fk(7)]&&s[_fk(8)][0]);set(_fk(9),s[_fk(10)]||s[_fk(11)]&&s[_fk(12)][0]);}catch(e){}}function fragBuild(){var p=($(_fk(13)).value||'').trim()||_fk(14),l=($(_fk(15)).value||'').trim()||_fk(16),iv=($(_fk(17)).value||'').trim();var okR=function(v){return /^\\d+(-\\d+)?$/.test(v);};if(!(p===_fk(18)||okR(p)))return{err:_fk(19)};if(!okR(l))return{err:_fk(20)};if(iv&&!okR(iv))return{err:_fk(21)};var st={[_fk(22)]:iv?[iv]:[],[_fk(23)]:l,[_fk(24)]:[l],[_fk(25)]:'',[_fk(26)]:p};if(iv)st[_fk(27)]=iv;return{[_fk(28)]:JSON.stringify({[_fk(29)]:[{[_fk(30)]:st,[_fk(31)]:_fk(32)}]})};}function loadFrag(cb){post(_fk(33),{action:_fk(34)}).then(function(r){if(r.j&&r.j.ok){FRAG=r.j;fragFill(FRAG.cfg);}if(cb)cb();}).catch(function(){});}function loadTools(){loadBanner();loadNodes();loadFrag();};

  function skin(){var g=document.documentElement.getAttribute('data-skin')==='gold'; var a=$('sk-gold'),p=$('sk-purple'); if(a)a.classList.toggle('on',g); if(p)p.classList.toggle('on',!g);}
  skin();
  document.addEventListener('change',function(e){
    var s=e.target.closest('select[data-nd-user]'); if(!s) return;
    out('nd-out','در حال اعمال…');
    post('/_my/api/nodes',{action:'assign',uuid:s.getAttribute('data-nd-user'),node:s.value}).then(function(r){
      var bad=[]; var o=r.j.sync||{}; Object.keys(o).forEach(function(n){if(!o[n].ok) bad.push(o[n].error);});
      out('nd-out',r.j.ok?(bad.length?('ذخیره شد ولی همگام‌سازی نشد: '+bad.join(' | ')):'اعمال شد ✓'):(r.j.error||'خطا')); });
  });
  document.addEventListener('click',function(e){
    var b=e.target.closest('button'); if(!b) return;
    var id=b.id;
    if(b.getAttribute('data-nd-dom')){ var di=b.getAttribute('data-nd-dom'), de=$('nd-dom-'+di);
      post('/_my/api/nodes',{action:'setdomain',id:di,domain:de?de.value:''}).then(function(r){
        out('nd-out', r.j&&r.j.ok?('دامنه ذخیره شد ✓ — کانفیگ‌های این نود با «'+(r.j.domain||'دامنه اصلی نود')+'» ساخته می‌شوند'):((r.j&&r.j.error)||'خطا'));
        if(r.j&&r.j.ok) loadNodes(); }); return; }
    if(b.getAttribute('data-nd-del')){ if(!confirm('این نود حذف شود؟ کاربرانش به پنل اصلی برمی‌گردند.')) return;
      post('/_my/api/nodes',{action:'del',id:b.getAttribute('data-nd-del')}).then(function(){loadNodes();}); return; }
    if(id==='nd-add'){
      post('/_my/api/nodes',{action:'add',name:$('nd-name').value,host:$('nd-host').value,secret:$('nd-secret').value}).then(function(r){
        if(r.j.ok){ out('nd-out',r.j.ping?'نود اضافه شد و اتصال برقرار است ✓':'نود اضافه شد ولی اتصال برقرار نشد: '+r.j.pingError); $('nd-name').value='';$('nd-host').value='';$('nd-secret').value=''; loadNodes(); }
        else out('nd-out',r.j.error||'خطا'); }); return; }
    if(id==='fg-save'){ var fb=fragBuild(); if(fb.err){ out('fg-out',fb.err); return; }
      post('/_my/api/frag',{action:'cfg',cfg:fb.cfg}).then(function(r){ out('fg-out',r.j.ok?'ذخیره شد ✓':(r.j.error||'خطا')); if(r.j.ok){ FRAG.cfg=r.j.cfg; } }); return; }
    if(id==='fg-reset'){ post('/_my/api/frag',{action:'cfg',cfg:''}).then(function(r){ out('fg-out',r.j.ok?'به پیش‌فرض برگشت ✓':(r.j.error||'خطا')); if(r.j.ok){ FRAG.cfg=r.j.cfg; ['fg-packets','fg-length','fg-interval'].forEach(function(i){$(i).value='';}); fragFill(r.j.cfg); } }); return; }
    if(id==='nd-move-all'){ var sel=$('nd-move-node'); if(!sel) return;
      var tgt=sel.value?((NODES.filter(function(n){return n.id===sel.value;})[0]||{}).name||'نود'):'پنل اصلی';
      if(!confirm('همه‌ی کاربران به «'+tgt+'» منتقل شوند؟')) return;
      out('nd-out','در حال انتقال…');
      post('/_my/api/nodes',{action:'move_all',node:sel.value}).then(function(r){
        var bad=[]; var o=r.j.sync||{}; Object.keys(o).forEach(function(n){if(!o[n].ok) bad.push(o[n].error);});
        out('nd-out',r.j.ok?(bad.length?('منتقل شد ولی همگام‌سازی ناقص بود: '+bad.join(' | ')):(fa(r.j.moved)+' کاربر به «'+tgt+'» منتقل شد ✓')):(r.j.error||'خطا'));
        if(r.j.ok) loadNodes(); }); return; }
    if(id==='nd-sync'){ out('nd-out','در حال همگام‌سازی…');
      post('/_my/api/nodes',{action:'sync'}).then(function(r){ var bad=[]; ['push','pull'].forEach(function(k){var o=r.j[k]||{}; Object.keys(o).forEach(function(n){if(!o[n].ok) bad.push(o[n].error);});});
        out('nd-out',bad.length?('مشکل: '+bad.join(' | ')):'همگام شد ✓'); loadNodes(); }); return; }
    if(id==='sk-gold'||id==='sk-purple'){
      var g=id==='sk-gold'; if(g) document.documentElement.setAttribute('data-skin','gold'); else document.documentElement.removeAttribute('data-skin');
      try{localStorage.setItem('god-skin',g?'gold':'purple');}catch(x){} skin(); return;
    }
    if(id==='tl-kill'){ if(!confirm('همه‌ی کاربران فعال غیرفعال شوند؟')) return;
      post('/_my/api/kill',{action:'on'}).then(function(r){out('tl-kill-out',r.j.ok?(fa(r.j.disabled)+' کاربر غیرفعال شد.'):(r.j.error||'خطا'));}); }
    else if(id==='tl-revive'){
      post('/_my/api/kill',{action:'off'}).then(function(r){out('tl-kill-out',r.j.ok?(fa(r.j.restored)+' کاربر به حالت قبل برگشت.'):(r.j.error||'خطا'));}).catch(function(){out('tl-kill-out','قطع اضطراری فعال نبوده است.');}); }
    else if(id==='tl-an-set'||id==='tl-mt-set'){
      var t=($('tl-text').value||'').trim(); if(!t){out('tl-an-state','متن را بنویسید.');return;}
      post(id==='tl-an-set'?'/_my/api/announce':'/_my/api/maint',{action:'on',text:t}).then(function(){loadBanner();});}
    else if(id==='tl-an-clear'){
      post('/_my/api/announce',{action:'off'}).then(function(){return post('/_my/api/maint',{action:'off'});}).then(function(){$('tl-text').value='';loadBanner();}); }
    else if(id==='tl-backup') backup($('tl-backup-out'));
    else if(id==='tl-restore'){
      var rf=$('tl-restore-file');
      if(!rf||!rf.files||!rf.files.length){out('tl-backup-out','اول فایل بکاپ (.json) را انتخاب کن.');return;}
      if(!confirm('همه‌ی داده‌های فعلی پنل با فایل بکاپ جایگزین شود؟')) return;
      out('tl-backup-out','در حال بازیابی…');
      var rd=new FileReader();
      rd.onload=function(){ post('/_my/api/restore',{data:String(rd.result||'')}).then(function(r){ out('tl-backup-out',r.j&&r.j.ok?(r.j.message||'بازیابی شد ✓'):((r.j&&r.j.error)||'خطا')); if(r.j&&r.j.ok){ loadNodes(); } }).catch(function(){out('tl-backup-out','خطای شبکه');}); };
      rd.readAsText(rf.files[0]); }
    else if(id==='tl-diag'){
      var v=($('tl-sub').value||'').trim(); if(!v){out('tl-diag-out','لینک اشتراک یا توکن را وارد کنید.');return;}
      post('/_my/api/diag',{sub:v}).then(function(r){out('tl-diag-out',r.j.report||r.j.error||'');}); }
  });
})();

(function(){
  function show(j){
    var a=j&&j.announce&&j.announce.on?j.announce.text:'', m=j&&j.maint&&j.maint.on?j.maint.text:'';
    var el=document.getElementById('god-banner-bar'), txt=m||a;
    if(!txt){ if(el) el.remove(); return; }
    if(!el){ el=document.createElement('div'); el.id='god-banner-bar'; document.body.insertBefore(el,document.body.firstChild); }
    el.className=m?'maint':''; el.textContent=(m?'🛠 ':'📣 ')+txt;
  }
  function poll(){ fetch('/_my/banner').then(function(r){return r.json();}).then(show).catch(function(){}); }
  setTimeout(poll,800); setInterval(poll,60000);
})();

</script>
</body>
</html>`;
var fa = `<!doctype html>
<html dir="rtl" lang="fa">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="theme-color" content="#04060e">
<title>GOD — اشتراک</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css">
<link rel="icon" href="${G}">
<style>
*{box-sizing:border-box;margin:0;padding:0}
:root{
  --g:214,176,62; --p:139,92,246;
  --bg0:#06040c; --bg1:#0b0716; --card:rgba(22,15,40,.78); --card2:rgba(14,9,28,.92);
  --line:rgba(139,92,246,.24); --line2:rgba(214,176,62,.40);
  --blue:#d6b03e; --cyan:#a78bfa; --txt:#f3eefc; --mut:#a89ec6; --mut2:#6f6590;
  --ok:#2fd98a; --warn:#ffb020; --bad:#ff5470; --rad:16px;
  --glow:0 0 24px rgba(139,92,246,.28); --accLt:#fbeeb8; --accHi:#f5dc8a;
  --accGrad:linear-gradient(135deg,#c79b2d,#f6dc82); --accGrad2:linear-gradient(90deg,#7c3aed,#d6b03e);
  --numGrad:linear-gradient(135deg,#f9e9a8,#d6b03e); --accTextGrad:linear-gradient(135deg,#fff6d6,#f5dc8a 45%,#c4a1ff);
  --cardGrad:linear-gradient(160deg,rgba(32,21,58,.9),rgba(12,8,24,.95));
  --sideGrad:linear-gradient(180deg,rgba(20,13,38,.97),rgba(8,5,16,.99));
  --ringGrad:linear-gradient(135deg,rgba(139,92,246,.55),rgba(139,92,246,0) 40%,rgba(214,176,62,.45) 85%);
  --conic:conic-gradient(from 0deg,#7c3aed,#f5dc8a,#a855f7,#7c3aed);
  --orbA:#2a1550; --orbB:#2a1550; --orbC:#2a1550; --star:#d6b03e;
}
html[data-skin="gold"]:root{
  --g:212,175,55; --p:150,140,120;
  --bg0:#08080b; --bg1:#0e0e12; --card:rgba(20,20,26,.80); --card2:rgba(12,12,16,.92);
  --line:rgba(255,255,255,.09); --line2:rgba(212,175,55,.40);
  --blue:#d4af37; --cyan:#f2d675; --txt:#f5f1e6; --mut:#a8a396; --mut2:#6e6a60;
  --glow:0 0 24px rgba(212,175,55,.22); --accLt:#fbeeb8; --accHi:#f2d675;
  --accGrad:linear-gradient(135deg,#c79b2d,#f6dc82); --accGrad2:linear-gradient(90deg,#b8932b,#f2d675);
  --numGrad:linear-gradient(135deg,#f9e9a8,#d4af37); --accTextGrad:linear-gradient(135deg,#fff6d6,#f2d675 60%,#d4af37);
  --cardGrad:linear-gradient(160deg,rgba(26,26,32,.92),rgba(12,12,16,.95));
  --sideGrad:linear-gradient(180deg,rgba(16,16,20,.98),rgba(8,8,11,.99));
  --ringGrad:linear-gradient(135deg,rgba(212,175,55,.55),rgba(212,175,55,0) 45%,rgba(212,175,55,.35) 90%);
  --conic:conic-gradient(from 0deg,#d4af37,#f6dc82,#8a6d1c,#d4af37);
}
body{font-family:Vazirmatn,'Segoe UI',Tahoma,sans-serif;background:var(--bg0);color:var(--txt);min-height:100vh;padding:26px 14px 60px;overflow-x:hidden}
body::before{content:'';position:fixed;inset:0;z-index:-2;background:
 radial-gradient(900px 460px at 50% -8%,color-mix(in srgb,var(--blue) 22%,transparent),transparent 62%),
 radial-gradient(700px 400px at 100% 105%,color-mix(in srgb,var(--cyan) 14%,transparent),transparent 60%),var(--bg0)}
body::after{content:'';position:fixed;inset:0;z-index:-1;opacity:.45;pointer-events:none;
 background-image:radial-gradient(color-mix(in srgb,var(--blue) 10%,transparent) 1px,transparent 1px);background-size:26px 26px}
.wrap{max-width:780px;margin:0 auto}
.hide{display:none!important}
a{color:var(--cyan);text-decoration:none}
.icn{width:1.05em;height:1.05em;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0;vertical-align:-0.18em}
.head{text-align:center;margin-bottom:22px;perspective:900px}
/* ---------- لوگو و هاله چرخان ---------- */
.hwrap{display:grid;place-items:center;transform-style:preserve-3d;transition:transform .25s ease-out}
.halo{width:104px;height:104px;position:relative;display:grid;place-items:center;transform-style:preserve-3d;animation:logofloat 5.2s ease-in-out infinite}
.halo img{width:100%;height:100%;object-fit:cover;object-position:center;border-radius:50%;display:block;position:relative;z-index:2;box-shadow:0 0 34px color-mix(in srgb,var(--blue) 55%,transparent)}
.halo::before{content:'';position:absolute;inset:-7px;border-radius:50%;border:2px solid transparent;
 background:var(--conic) border-box;
 -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;
 animation:spin 5.5s linear infinite;filter:drop-shadow(0 0 10px color-mix(in srgb,var(--blue) 60%,transparent))}
.halo::after{content:'';position:absolute;inset:-20px;border-radius:50%;z-index:0;pointer-events:none;
 background:radial-gradient(circle,color-mix(in srgb,var(--blue) 22%,transparent),transparent 68%);animation:pulse 3.2s ease-in-out infinite}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes logofloat{0%,100%{transform:rotateY(-10deg) rotateX(6deg) translateY(0)}50%{transform:rotateY(10deg) rotateX(-6deg) translateY(-9px)}}
@keyframes pulse{0%,100%{opacity:.5;transform:scale(1)}50%{opacity:1;transform:scale(1.12)}}
.brand{font-size:31px;font-weight:900;letter-spacing:5px;
 background:var(--accTextGrad);-webkit-background-clip:text;background-clip:text;color:transparent}
.subt{color:var(--mut);font-size:12.5px;margin-top:6px}
.chip{display:inline-flex;align-items:center;gap:6px;font-size:11px;padding:3.5px 11px;border-radius:99px;border:1px solid var(--line2);color:var(--accHi);margin:3px;background:color-mix(in srgb,var(--bg0) 60%,transparent)}
.chip .icn{width:12px;height:12px}
.chip.clk{cursor:pointer;transition:background .2s}
.chip.clk:hover{background:color-mix(in srgb,var(--blue) 16%,transparent);color:var(--accLt)}
.card{background:color-mix(in srgb,var(--blue) 7%,#0a1120);border:1px solid var(--line);border-radius:17px;padding:20px;margin-bottom:15px;backdrop-filter:blur(10px);position:relative}
.card::before{content:'';position:absolute;inset:-1px;border-radius:18px;padding:1px;pointer-events:none;opacity:0;transition:opacity .25s;
 background:var(--ringGrad);
 -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.card:hover::before{opacity:1}
.card h2{font-size:15.5px;font-weight:800;display:flex;align-items:center;gap:9px;margin-bottom:13px;flex-wrap:wrap}
.card h2 .ln{flex:1;height:1px;background:linear-gradient(90deg,var(--line2),transparent)}
.card h2 .hic{width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 32%,transparent),color-mix(in srgb,var(--cyan) 14%,transparent));border:1px solid var(--line2);color:var(--accLt);flex-shrink:0}
.card h2 .hic .icn{width:16px;height:16px}
.badge{display:inline-block;font-size:10px;padding:2.5px 9px;border-radius:99px;border:1px solid var(--line2);color:var(--accLt)}
.strow{display:flex;gap:9px;flex-wrap:wrap;margin-bottom:12px}
.st{flex:1;min-width:118px;background:color-mix(in srgb,var(--bg0) 70%,transparent);border:1px solid var(--line);border-radius:12px;padding:10px 13px}
.st .l{font-size:10.5px;color:var(--mut);display:flex;align-items:center;gap:6px}
.st .l .icn{width:13px;height:13px;color:var(--accHi)}
.st .v{font-size:14.5px;font-weight:800;margin-top:4px}
.pb{height:7px;background:color-mix(in srgb,var(--blue) 13%,transparent);border-radius:99px;overflow:hidden;margin:6px 0 2px}
.pb i{display:block;height:100%;border-radius:99px;background:var(--accGrad2);box-shadow:0 0 9px color-mix(in srgb,var(--cyan) 50%,transparent);position:relative;overflow:hidden;transition:width .8s cubic-bezier(.2,.8,.2,1)}
.pb i::after{content:'';position:absolute;top:0;left:-60%;width:45%;height:100%;transform:skewX(-18deg);
 background:linear-gradient(90deg,transparent,rgba(255,255,255,.35),transparent);animation:sweep 3.4s ease-in-out infinite}
@keyframes sweep{0%{left:-60%}55%,100%{left:130%}}
/* کارت بالای کاربر: رینگ + آمار */
.ucard-top{display:flex;gap:16px;align-items:center;flex-wrap:wrap;margin-bottom:13px}
.uring{position:relative;width:96px;height:96px;flex-shrink:0;margin:0 auto}
.uring svg{width:96px;height:96px;transform:rotate(-90deg);display:block}
.uring circle{fill:none;stroke-width:8;stroke-linecap:round}
.uring .bgc{stroke:color-mix(in srgb,var(--blue) 14%,transparent)}
.uring .fgc{stroke:url(#rg2);filter:drop-shadow(0 0 7px color-mix(in srgb,var(--cyan) 50%,transparent));transition:stroke-dashoffset .9s cubic-bezier(.2,.8,.2,1)}
#rg2 stop:nth-child(1){stop-color:var(--blue)}
#rg2 stop:nth-child(2){stop-color:var(--cyan)}
.uring .ulbl{position:absolute;inset:0;display:grid;place-items:center;text-align:center}
.uring .ulbl b{font-size:16px;font-weight:900;color:var(--accHi);display:block;line-height:1.1}
.uring .ulbl span{font-size:8.5px;color:var(--mut2);display:block;margin-top:1px}
.ustats{flex:1;min-width:210px}
.uav{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:15px;color:var(--txt);flex-shrink:0;background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 55%,transparent),color-mix(in srgb,var(--cyan) 30%,transparent));border:1px solid var(--line2);box-shadow:0 4px 14px color-mix(in srgb,var(--blue) 28%,transparent)}
.stt{display:inline-flex;align-items:center;gap:5px;font-size:11px;padding:3px 10px;border-radius:99px}
.stt.on{color:var(--ok);background:rgba(47,217,138,.1)}
.stt.off{color:var(--bad);background:rgba(255,84,112,.1)}
.stt.exp{color:var(--warn);background:rgba(255,176,32,.1)}
/* کاشی‌های مشخصات ${_k(245)} */
.ctrow{display:grid;grid-template-columns:repeat(auto-fit,minmax(105px,1fr));gap:8px;margin:4px 0 13px}
.ct{background:color-mix(in srgb,var(--bg0) 65%,transparent);border:1px solid var(--line);border-radius:11px;padding:8.5px 11px;text-align:center}
.ct .c1{font-size:10px;color:var(--mut2)}
.ct .c2{font-size:12px;font-weight:800;color:var(--accLt);margin-top:3px;direction:ltr}
.ct .c2.fa{direction:rtl}
.lb{display:flex;align-items:center;gap:8px;background:rgba(2,5,12,.85);border:1px solid var(--line);border-radius:11px;padding:9px 12px;margin-bottom:7px;transition:border .2s}
.ltag{display:flex;align-items:center;gap:6px;margin:13px 0 5px;font-size:10.3px;color:var(--accHi);direction:rtl}
.ltag .lbar{flex:1;height:1px;background:var(--line)}
.ltag b{font-weight:700;font-family:ui-monospace,monospace;font-size:10px;letter-spacing:.2px}
.ltag span.kind{font-size:8.8px;font-weight:800;padding:1.5px 8px;border-radius:99px;border:1px solid var(--line2);color:var(--mut)}
.ltag.k-ip span.kind{color:#7ee2b8;border-color:rgba(46,217,138,.4)}
.ltag.k-ex span.kind{color:#fcd34d;border-color:rgba(255,176,32,.4)}
.lb:hover{border-color:var(--line2)}
.lb code{flex:1;direction:ltr;text-align:left;font-size:10.5px;color:var(--accLt);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-family:ui-monospace,monospace}
.cp{cursor:pointer;font-size:11px;padding:4.5px 11px;border-radius:8px;border:1px solid var(--line2);background:color-mix(in srgb,var(--blue) 10%,transparent);color:var(--accLt);white-space:nowrap;font-weight:700;display:inline-flex;align-items:center;gap:5px}
.cp:hover{background:color-mix(in srgb,var(--blue) 22%,transparent)}
.cp .icn{width:12px;height:12px}
.acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:5px}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:7px;border:none;cursor:pointer;border-radius:11px;
 padding:10px 19px;font-size:13.5px;font-weight:700;font-family:inherit;color:#fff;
 background:var(--accGrad);box-shadow:0 0 20px color-mix(in srgb,var(--blue) 30%,transparent);transition:filter .2s,transform .15s}
.btn:hover{filter:brightness(1.13);transform:translateY(-1px)}
.btn .icn{width:15px;height:15px}
.btn.ghost{background:color-mix(in srgb,var(--blue) 10%,transparent);border:1px solid var(--line2);box-shadow:none;color:var(--accLt)}
/* دانلود کلاینت‌ها */
.clrow{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:9px}
.cl{display:flex;align-items:center;gap:10px;background:color-mix(in srgb,var(--bg0) 70%,transparent);border:1px solid var(--line);border-radius:12px;padding:10px 13px;color:var(--txt);transition:all .2s}
.cl:hover{border-color:var(--line2);background:color-mix(in srgb,var(--blue) 10%,transparent);transform:translateY(-2px)}
.cl .ci{width:34px;height:34px;border-radius:10px;display:grid;place-items:center;color:var(--accLt);background:linear-gradient(135deg,color-mix(in srgb,var(--blue) 30%,transparent),color-mix(in srgb,var(--cyan) 14%,transparent));border:1px solid var(--line2);flex-shrink:0}
.cl .cn{font-size:12.5px;font-weight:800}
.cl .cp2{font-size:10px;color:var(--mut);margin-top:2px}
/* هشدار */
.warnb{display:flex;gap:11px;align-items:flex-start;border:1px solid rgba(255,176,32,.4);background:rgba(255,176,32,.08);border-radius:13px;padding:13px 15px;font-size:12.5px;line-height:1.9;color:#ffd88a;margin-bottom:15px}
.warnb .icn{width:19px;height:19px;margin-top:3px;flex-shrink:0}
.warnb a{color:#ffd88a;text-decoration:underline}
.qbox{background:#fff;border-radius:15px;padding:15px;box-shadow:0 24px 70px rgba(0,0,0,.7)}
.qbox svg{width:230px;height:230px;display:block}
.qrline{display:flex;justify-content:center;padding:14px;background:#fff;border-radius:14px;margin-top:13px}
.qrline svg{width:200px;height:200px}
.mask{position:fixed;inset:0;background:rgba(2,5,14,.8);backdrop-filter:blur(6px);z-index:50;display:flex;align-items:center;justify-content:center;padding:18px}
#toast{position:fixed;bottom:24px;right:50%;transform:translateX(50%);background:var(--accGrad);color:#fff;
 padding:11px 24px;border-radius:13px;font-size:13.5px;font-weight:700;box-shadow:0 12px 34px rgba(8,47,116,.5);z-index:99}
.foot{text-align:center;color:var(--mut2);font-size:11.5px;margin-top:26px;line-height:2.2}
.foot .flogo{width:20px;height:20px;object-fit:cover;border-radius:50%;vertical-align:-5px;margin-left:5px}
.foot .flink{display:inline-flex;align-items:center;gap:6px}
.foot .flink .icn{width:13px;height:13px}
.hint{background:color-mix(in srgb,var(--blue) 7%,transparent);border:1px solid color-mix(in srgb,var(--blue) 20%,transparent);border-radius:12px;padding:11px 14px;font-size:12px;color:#9db7ea;line-height:1.9;margin-bottom:15px}
.uhead{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.uhead .un{font-size:15px;font-weight:900;color:var(--txt)}
/* تست پینگ + نکات سرعت */
.tips{display:flex;flex-direction:column;gap:9px;margin-top:6px}
.tip{display:flex;gap:9px;align-items:flex-start;font-size:12px;color:#9db7ea;line-height:1.85;background:color-mix(in srgb,var(--bg0) 55%,transparent);border:1px solid var(--line);border-radius:11px;padding:9px 12px;transition:border .2s}
.tip:hover{border-color:var(--line2)}
.tip .icn{width:15px;height:15px;color:var(--accHi);margin-top:4px;flex-shrink:0}
.tip b{color:var(--accLt)}
#ping-val{font-size:16px;font-weight:900}
.pingrow{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-bottom:11px}
/* ---------- وضعیت متصلین زنده و ${_k(244)} تلگرام ---------- */
@keyframes fadeUp2{from{opacity:0;transform:translateY(13px)}to{opacity:1;transform:none}}
@keyframes popIn2{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:scale(1)}}
@keyframes livePulse{0%,100%{box-shadow:0 0 0 0 rgba(47,217,138,.5)}70%{box-shadow:0 0 0 7px rgba(47,217,138,0)}}
@keyframes rippleX{to{transform:scale(3);opacity:0}}
@keyframes shineMove{0%{transform:translateX(-170%) skewX(-18deg)}100%{transform:translateX(280%) skewX(-18deg)}}
#users .card{animation:fadeUp2 .55s cubic-bezier(.22,.9,.36,1) both}
#users .card:nth-child(2){animation-delay:.08s}#users .card:nth-child(3){animation-delay:.16s}#users .card:nth-child(4){animation-delay:.24s}
.cp{position:relative;overflow:hidden}
.btn{position:relative;overflow:hidden;transition:transform .16s cubic-bezier(.34,1.56,.64,1),filter .2s}
.btn:active{transform:translateY(0) scale(.94)}
.btn::before{content:'';position:absolute;inset:0;background:linear-gradient(105deg,transparent 38%,rgba(255,255,255,.3) 50%,transparent 62%);transform:translateX(-170%) skewX(-18deg);pointer-events:none}
.btn:hover::before{animation:shineMove .9s ease}
.ripple{position:absolute;border-radius:50%;background:rgba(255,255,255,.4);pointer-events:none;animation:rippleX .65s ease-out forwards}
.conns{display:inline-flex;align-items:center;gap:7px;font-size:11.5px;font-weight:800;padding:3px 11px;border-radius:99px;border:1px solid var(--line2);color:var(--mut)}
.conns.on{color:var(--ok);border-color:rgba(47,217,138,.45);background:rgba(47,217,138,.09)}
.conns i{width:7px;height:7px;border-radius:99px;background:currentColor}
.conns.on i{animation:livePulse 1.7s infinite}
.tgcard2{border:1px solid color-mix(in srgb,#229ED9 34%,transparent);background:linear-gradient(135deg,rgba(34,158,217,.12),rgba(34,158,217,.03));border-radius:17px;padding:17px;margin-bottom:16px;animation:fadeUp2 .5s both}
.tgcard2 h2{display:flex;align-items:center;gap:9px;font-size:14.5px;margin-bottom:10px}
.tgres{border:1px dashed var(--line2);border-radius:14px;padding:13px;margin-top:12px;animation:popIn2 .4s cubic-bezier(.34,1.56,.64,1) both}
.tg-host{display:flex;align-items:center;gap:9px;flex-wrap:wrap;margin-bottom:10px}
.tg-host b{font-family:ui-monospace,monospace;font-size:12.5px;color:var(--accLt);direction:ltr}
.tg-ms{font-size:11px;font-weight:800;padding:3px 10px;border-radius:99px;border:1px solid}
.tg-ms.g{color:var(--ok);border-color:rgba(47,217,138,.4);background:rgba(47,217,138,.08)}
.tg-ms.m{color:#ffd88a;border-color:rgba(255,176,32,.4);background:rgba(255,176,32,.08)}
.tg-ms.b{color:var(--bad);border-color:rgba(255,84,112,.4);background:rgba(255,84,112,.08)}
.linkbox{display:flex;align-items:center;gap:8px;border:1px solid var(--line);border-radius:11px;padding:9px 12px;margin-top:8px;background:color-mix(in srgb,var(--bg0) 55%,transparent);flex-wrap:wrap}
.linkbox code{font-size:10.5px;color:var(--accLt);word-break:break-all;flex:1;min-width:140px}
@media (max-width:560px){.ucard-top{flex-direction:column}.ustats{width:100%}}
</style>
<script>try{if(localStorage.getItem("god-skin")==="gold")document.documentElement.setAttribute("data-skin","gold");}catch(e){}</script>
<style id="god-css">${GOD_CSS_SUB}</style>
</head>
<body>

<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="i-user" viewBox="0 0 24 24"><circle cx="12" cy="8" r="3.6"/><path d="M4.5 20c1-3.6 3.9-5.6 7.5-5.6s6.5 2 7.5 5.6"/></symbol>
<symbol id="i-up" viewBox="0 0 24 24"><path d="M12 19V5M5.5 11.5 12 5l6.5 6.5"/></symbol>
<symbol id="i-down" viewBox="0 0 24 24"><path d="M12 5v14M5.5 12.5 12 19l6.5-6.5"/></symbol>
<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2.5"/></symbol>
<symbol id="i-zap" viewBox="0 0 24 24"><path d="M13 2.5 4.5 13.5h6L11 21.5l8.5-11h-6z"/></symbol>
<symbol id="i-copy" viewBox="0 0 24 24"><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5.5 15h-.7A1.8 1.8 0 0 1 3 13.2V4.8A1.8 1.8 0 0 1 4.8 3h8.4A1.8 1.8 0 0 1 15 4.8v.7"/></symbol>
<symbol id="i-send" viewBox="0 0 24 24"><path d="M21 3.5 10.5 14"/><path d="M21 3.5 14.5 21l-4-7-7-4z"/></symbol>
<symbol id="i-link" viewBox="0 0 24 24"><path d="M10 13.5a4.5 4.5 0 0 0 6.4.4l2.8-2.8a4.5 4.5 0 0 0-6.4-6.4l-1.4 1.4"/><path d="M14 10.5a4.5 4.5 0 0 0-6.4-.4l-2.8 2.8a4.5 4.5 0 0 0 6.4 6.4l1.4-1.4"/></symbol>
<symbol id="i-qr" viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="14" y="3.5" width="6.5" height="6.5" rx="1"/><rect x="3.5" y="14" width="6.5" height="6.5" rx="1"/><path d="M14 14h3.2v3.2H14zM20.5 20.5h-3.4M20.5 14v3.4"/></symbol>
<symbol id="i-sim" viewBox="0 0 24 24"><path d="M6 3h8.5L20 8.5V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z"/><rect x="8.5" y="12" width="7" height="7" rx="1.4"/><path d="M10.7 15.4h.01M13.3 15.4h.01M10.7 17.6h.01M13.3 17.6h.01"/></symbol>
<symbol id="i-dl" viewBox="0 0 24 24"><path d="M12 3.5v12M6.5 10 12 15.5 17.5 10"/><path d="M4 19.5h16"/></symbol>
<symbol id="i-refresh" viewBox="0 0 24 24"><path d="M20 11.5A8 8 0 1 1 12 4a8 8 0 0 1 5.7 2.4L20 8.5"/><path d="M20 3.5v5h-5"/></symbol>
<symbol id="i-warn" viewBox="0 0 24 24"><path d="M12 3.5 2.5 20h19z"/><path d="M12 10v4.5M12 17.2h.01"/></symbol>
<symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.6 2.3 3.9 5.1 3.9 8.5s-1.3 6.2-3.9 8.5c-2.6-2.3-3.9-5.1-3.9-8.5s1.3-6.2 3.9-8.5z"/></symbol>
<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 2.8 4.5 5.6v5.2c0 4.6 3.1 8.3 7.5 10.4 4.4-2.1 7.5-5.8 7.5-10.4V5.6z"/></symbol>
<symbol id="i-gauge" viewBox="0 0 24 24"><path d="M4.5 19a9 9 0 1 1 15 0"/><path d="M12 14.5 15.5 9"/><circle cx="12" cy="14.5" r="1.6"/><path d="M5.5 15.5h.01M8.2 9h.01M15.8 9h.01"/></symbol>
<symbol id="i-bulb" viewBox="0 0 24 24"><path d="M9.5 18h5"/><path d="M10.2 21h3.6"/><path d="M12 3a6 6 0 0 1 3.6 10.8c-.7.55-1.1 1.2-1.1 2.2h-5c0-1-.4-1.65-1.1-2.2A6 6 0 0 1 12 3z"/></symbol>
<symbol id="i-fp" viewBox="0 0 24 24"><path d="M12 11.5v4.5"/><path d="M8.6 11a4.7 4.7 0 0 1 7.4-1.4c.6.6.9 1.4.9 2.3v2.3"/><path d="M5.4 9.4A8 8 0 0 1 20 12.6"/><path d="M5.1 12.8c.2 1.7.6 3.4 1.3 5"/><path d="M9 13.3c0-.7 0-1.4.1-2.1"/><path d="M15.3 20.2c.5-1.4.7-2.9.7-4.5"/></symbol>
<symbol id="i-cal" viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M8 3v4M16 3v4M3.5 10.5h17"/></symbol>
<symbol id="i-info" viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.5"/><path d="M12 11v5.5M12 7.6h.01"/></symbol>
</defs></svg>
<div class="wrap">
  <div class="head" id="head3d">
    <div class="hwrap" id="hwrap"><div class="halo"><img src="${G}" alt="GOD"></div></div>
    <div class="brand">GOD</div>
    <div class="subt">صفحه اشتراک ${_k(245)} — GOD PANEL</div>
    <div id="chips"></div>
  </div>

  <div id="warnbox"></div>

  <div class="hint">برای اتصال: لینک اشتراک پایین را در نرم‌افزار (${_k(260)}، ${_k(249)}، ${_k(261)}، ${_k(250)} و…) وارد کنید یا لینک هر ${_k(245)} را جداگانه کپی و با QR اسکن کنید. اولین بار «به‌روزرسانی اشتراک» را در نرم‌افزار بزنید. اتصال از دامنه رسمی Cloudflare انجام می‌شود.</div>

  <div class="card" id="subcard">
    <h2><span class="hic"><svg class="icn"><use href="#i-link"/></svg></span>لینک اشتراک <span class="ln"></span></h2>
    <div class="lb"><code id="suburl" dir="ltr"></code><span class="cp" id="cp-sub"><svg class="icn"><use href="#i-copy"/></svg>کپی</span></div>
    <div class="acts">
      <button class="btn" id="copy-all"><svg class="icn"><use href="#i-copy"/></svg>کپی همه ${_k(245)}‌ها</button>
      <a class="btn ghost" id="dl-base64" download="god-sub.txt"><svg class="icn"><use href="#i-down"/></svg>دانلود فایل اشتراک</a>
      <button class="btn ghost" id="qr-sub"><svg class="icn"><use href="#i-qr"/></svg>QR اشتراک</button>
      <button class="btn ghost" id="btn-reload"><svg class="icn"><use href="#i-refresh"/></svg>بازآوری</button>
    </div>
    <div class="qrline hide" id="subqr"></div>
  </div>

  <div class="card">
    <h2><span class="hic"><svg class="icn"><use href="#i-info"/></svg></span>مشخصات فنی اشتراک <span class="ln"></span></h2>
    <div class="ctrow" style="margin-bottom:9px">
      <div class="ct"><div class="c1">پروتکل</div><div class="c2">${_k(246)}</div></div>
      <div class="ct"><div class="c1">انتقال</div><div class="c2">WebSocket</div></div>
      <div class="ct"><div class="c1">اثر انگشت</div><div class="c2" id="nt-fp">…</div></div>
      <div class="ct"><div class="c1">امنیت</div><div class="c2">TLS</div></div>
      <div class="ct"><div class="c1">پورت‌های TLS</div><div class="c2" id="nt-tls">…</div></div>
      <div class="ct"><div class="c1">پورت‌های ساده</div><div class="c2" id="nt-plain">…</div></div>
      <div class="ct"><div class="c1">مسیر</div><div class="c2" style="font-size:10px">/?ed=2048</div></div>
      <div class="ct"><div class="c1">Early Data</div><div class="c2">فعال</div></div>
      <div class="ct"><div class="c1">دامنه</div><div class="c2" style="font-size:9.5px" id="nt-host">…</div></div>
    </div>
    <div class="hint" style="margin-bottom:0" id="nt-upd">…</div>
  </div>

  <div class="card">
    <h2><span class="hic"><svg class="icn"><use href="#i-dl"/></svg></span>دانلود نرم‌افزارهای اتصال <span class="ln"></span></h2>
    <div class="clrow">
      <a class="cl" href="https://play.google.com/store/apps/details?id=com.${_k(254)}.ang" target="_blank" rel="noopener"><span class="ci"><svg class="icn"><use href="#i-dl"/></svg></span><span><span class="cn">${_k(248)}</span><span class="cp2" style="display:block">اندروید</span></span></a>
      <a class="cl" href="https://github.com/${_k(256)}/${_k(256)}-app/releases/latest" target="_blank" rel="noopener"><span class="ci"><svg class="icn"><use href="#i-dl"/></svg></span><span><span class="cn">${_k(249)}</span><span class="cp2" style="display:block">اندروید / iOS / PC</span></span></a>
      <a class="cl" href="https://github.com/MatsuriDayo/${_k(261)}ForAndroid/releases/latest" target="_blank" rel="noopener"><span class="ci"><svg class="icn"><use href="#i-dl"/></svg></span><span><span class="cn">${_k(261)}</span><span class="cp2" style="display:block">اندروید</span></span></a>
      <a class="cl" href="https://apps.apple.com/us/app/${_k(262)}/id6450534064" target="_blank" rel="noopener"><span class="ci"><svg class="icn"><use href="#i-dl"/></svg></span><span><span class="cn">${_k(250)}</span><span class="cp2" style="display:block">آیفون</span></span></a>
      <a class="cl" href="https://apps.apple.com/us/app/${_k(263)}/id6446822711" target="_blank" rel="noopener"><span class="ci"><svg class="icn"><use href="#i-dl"/></svg></span><span><span class="cn">${_k(255)}</span><span class="cp2" style="display:block">آیفون</span></span></a>
      <a class="cl" href="https://github.com/2dust/${_k(254)}N/releases/latest" target="_blank" rel="noopener"><span class="ci"><svg class="icn"><use href="#i-dl"/></svg></span><span><span class="cn">${_k(254)}N</span><span class="cp2" style="display:block">ویندوز</span></span></a>
    </div>
  </div>

  <div class="card">
    <h2><span class="hic"><svg class="icn"><use href="#i-gauge"/></svg></span>تست پینگ و بهینه‌سازی سرعت <span class="ln"></span></h2>
    <div class="pingrow">
      <div class="st" style="min-width:190px;flex:1">
        <div class="l"><svg class="icn"><use href="#i-zap"/></svg>تأخیر پاسخ سرور (زنده)</div>
        <div class="v" id="ping-val" style="font-size:16px">…</div>
        <div class="pb" style="margin-top:8px"><i id="ping-bar" style="width:4%"></i></div>
      </div>
      <button class="btn ghost" id="btn-ping" style="flex-shrink:0"><svg class="icn"><use href="#i-refresh"/></svg>تست مجدد پینگ</button>
    </div>
    <div class="tips">
      <div class="tip"><svg class="icn"><use href="#i-bulb"/></svg><span>پورت‌های <b>۴۴۳</b> و <b>۲۰۵۳</b> (TLS) معمولاً بهترین پایداری و سرعت را دارند؛ اگر یک پورت کند بود، ${_k(245)} پورت دیگری را امتحان کنید.</span></div>
      <div class="tip"><svg class="icn"><use href="#i-bulb"/></svg><span>در نرم‌افزار اتصال، گزینه <b>Mux</b> را خاموش نگه دارید — این سرور از Mux پشتیبانی نمی‌کند و روشن‌بودنش سرعت را کم می‌کند.</span></div>
      <div class="tip"><svg class="icn"><use href="#i-bulb"/></svg><span>در ساعت‌های شلوغ شبکه (۲۱ تا ۲۴)، اگر سرعت کم شد، یک بار اشتراک را <b>به‌روزرسانی</b> کنید یا ${_k(245)} بدون TLS (پورت ۸۰) را تست کنید.</span></div>
      <div class="tip"><svg class="icn"><use href="#i-bulb"/></svg><span>اگر هیچ‌کدام جواب نداد، از <b>پشتیبانی تلگرام</b> بخواهید اپراتور سیم‌کارت شما را روی ${_k(245)} ثبت کند.</span></div>
    </div>
  </div>

  <div id="users"></div>

  <div class="foot">
    <div><img class="flogo" src="${G}" alt=""><a id="tg-link" class="flink" href="#" target="_blank"><svg class="icn"><use href="#i-send"/></svg>کانال تلگرام</a></div>
    <div>GOD PANEL — ساخته‌شده روی Cloudflare Workers</div>
  </div>
</div>

<div class="mask hide" id="mask"><div class="qbox" id="qbox"></div></div>
<div id="toast" class="hide"></div>

<script>${QR_LIB}

// multibyte support
!function() {

  qrcode.stringToBytesFuncs['UTF-8'] = function(s) {
    // http://stackoverflow.com/questions/18729405/how-to-convert-utf8-string-to-byte-array
    function toUTF8Array(str) {
      var utf8 = [];
      for (var i=0; i < str.length; i++) {
        var charcode = str.charCodeAt(i);
        if (charcode < 0x80) utf8.push(charcode);
        else if (charcode < 0x800) {
          utf8.push(0xc0 | (charcode >> 6),
              0x80 | (charcode & 0x3f));
        }
        else if (charcode < 0xd800 || charcode >= 0xe000) {
          utf8.push(0xe0 | (charcode >> 12),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
        // surrogate pair
        else {
          i++;
          // UTF-16 encodes 0x10000-0x10FFFF by
          // subtracting 0x10000 and splitting the
          // 20 bits of 0x0-0xFFFFF into two halves
          charcode = 0x10000 + (((charcode & 0x3ff)<<10)
            | (str.charCodeAt(i) & 0x3ff));
          utf8.push(0xf0 | (charcode >>18),
              0x80 | ((charcode>>12) & 0x3f),
              0x80 | ((charcode>>6) & 0x3f),
              0x80 | (charcode & 0x3f));
        }
      }
      return utf8;
    }
    return toUTF8Array(s);
  };

}();

(function (factory) {
  if (typeof define === 'function' && define.amd) {
      define([], factory);
  } else if (typeof exports === 'object') {
      module.exports = factory();
  }
}(function () {
    return qrcode;
}));
</script>
<script>
var D = __SUBDATA__;
function $(i){return document.getElementById(i)}
function esc(s){return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;')}
function fmtB(n){n=+n||0;var u=['B','KB','MB','GB','TB','PB'],i=0;while(Math.abs(n)>=1024&&i<u.length-1){n/=1024;i++}return (i===0?n:n.toFixed(2))+' '+u[i]}
function faN(n){try{return (+n||0).toLocaleString('fa-IR')}catch(e){return String(n)}}
var tT;
function toast(m){var t=$('toast');t.textContent=m;t.classList.remove('hide');clearTimeout(tT);tT=setTimeout(function(){t.classList.add('hide')},2400)}
function copy(txt,msg){
  var fb=function(){var ta=document.createElement('textarea');ta.value=txt;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(e){}document.body.removeChild(ta)};
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(txt).then(function(){toast(msg||'کپی شد')},function(){fb();toast(msg||'کپی شد')});
  else{fb();toast(msg||'کپی شد')}
}
function makeQr(uri,el){
  try{var qr=qrcode(0,'M');qr.addData(uri);qr.make();el.innerHTML=qr.createSvgTag(4,2)}
  catch(e){el.textContent='QR error'}
}
function leftOf(ts){if(!ts)return '∞';var ms=ts-Date.now();if(ms<=0)return 'منقضی شده';
 var s=Math.floor(ms/1000),d=Math.floor(s/86400),h=Math.floor((s%86400)/3600),m=Math.floor((s%3600)/60),ss=s%60;var o=[];
 if(d)o.push(faN(d)+' روز');if(h)o.push(faN(h)+' ساعت');if(m&&!d)o.push(faN(m)+' دقیقه');if(!d&&!h&&ss)o.push(faN(ss)+' ثانیه');
 return o.length?o.join(' و '):'کمتر از یک دقیقه'}


var multi = D.users.length > 1;
var allLinks = [];
D.users.forEach(function(g){ g.links.forEach(function(l){ allLinks.push(l.uri) }) });

var subUrl = location.origin + location.pathname + location.search.replace('&web=1','');
$('suburl').textContent = subUrl;
$('cp-sub').onclick = function(){ copy(subUrl,'لینک اشتراک کپی شد') };
$('copy-all').onclick = function(){ copy(allLinks.join('\\n'),'همه ${_k(245)}‌ها کپی شد ('+allLinks.length+' عدد)') };
$('dl-base64').href = subUrl + '&raw=0';
$('qr-sub').onclick = function(){ var q=$('subqr'); q.classList.remove('hide'); makeQr(subUrl,q); };
$('btn-reload').onclick = function(){ location.reload() };
$('tg-link').href = D.telegram || '#';

/* مشخصات فنی اشتراک */
(function(){
  var tl=$('nt-tls'),pl=$('nt-plain');
  if(tl)tl.textContent=faN(D.tlsCount||0)+' پورت';
  if(pl)pl.textContent=faN(D.plainCount||0)+' پورت';
  var nh=$('nt-host');if(nh)nh.textContent=D.host||'';
  var up='';
  try{up=new Date(D.generatedAt).toLocaleString('fa-IR')}catch(e){}
  var nu=$('nt-upd');
  if(nu)nu.innerHTML='این صفحه وضعیت لحظه‌ای مصرف و اعتبار شما را نشان می‌دهد و با هر بار باز شدن تازه می‌شود. آخرین به‌روزرسانی: <b>'+up+'</b> — نسخه پنل: <b>'+esc(D.version||'')+'</b>';
})();

/* تست پینگ زنده به سرور */
function pingTest(){
  var el=$('ping-val');if(!el)return;
  el.textContent='در حال تست…';el.style.color='';
  var t0=performance.now();
  fetch('/health?_p='+Date.now(),{cache:'no-store'}).then(function(){
    var ms=Math.max(1,Math.round(performance.now()-t0));
    el.textContent=faN(ms)+' میلی‌ثانیه';
    el.style.color=ms<250?'#2fd98a':(ms<700?'#ffb020':'#ff5470');
    var bar=$('ping-bar');if(bar)bar.style.width=Math.max(4,Math.min(100,Math.round(100-ms/14)))+'%';
  }).catch(function(){el.textContent='ناموفق';el.style.color='#ff5470'});
}
$('btn-ping').onclick=pingTest;pingTest();

/* ساعت زنده و تاریخ شمسی */
function tickClock(){
  var s;try{s=new Date().toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit',second:'2-digit'})}catch(e){s=new Date().toTimeString().slice(0,8)}
  var c=$('live-clock');if(c)c.textContent=s;
  var ds='';
  try{ds=new Date().toLocaleDateString('fa-IR',{weekday:'long',year:'numeric',month:'long',day:'numeric'})}catch(e){}
  if(ds&&ds!==tickClock.__d){tickClock.__d=ds;document.querySelectorAll('[data-fadate]').forEach(function(el){el.textContent=ds})}
}
setInterval(tickClock,1000);tickClock();

/* چیپ‌های بالای صفحه */
var chips = $('chips');
var upd = '—';
try{upd=new Date(D.generatedAt).toLocaleTimeString('fa-IR',{hour:'2-digit',minute:'2-digit'})}catch(e){}
if (multi) chips.innerHTML += '<span class="chip"><svg class="icn"><use href="#i-user"></use></svg>'+faN(D.users.length)+' کاربر</span>';
chips.innerHTML += '<span class="chip"><svg class="icn"><use href="#i-cal"></use></svg><span data-fadate>—</span></span>'
 + '<span class="chip"><svg class="icn"><use href="#i-link"></use></svg>'+faN(allLinks.length)+' ${_k(245)}</span>'
 + '<span class="chip"><svg class="icn"><use href="#i-globe"></use></svg><span dir="ltr">'+esc(D.host||'')+'</span></span>'
 + '<span class="chip"><svg class="icn"><use href="#i-clock"></use></svg>ساعت سرور: <span id="live-clock" dir="ltr">--:--:--</span></span>'
 + '<span class="chip clk" id="chip-reload" title="بازآوری صفحه"><svg class="icn"><use href="#i-refresh"></use></svg>به‌روزرسانی: '+upd+'</span>';
$('chip-reload').onclick=function(){location.reload()};
tickClock();

/* شمارش معکوس زنده */
var CD = [];
function tickCd(){
  var now = Date.now();
  CD.forEach(function(o){
    if(!o.el)return;
    var ms=(+o.exp||0)-now;
    if(o.hold){o.el.textContent='از اولین اتصال';o.el.style.color='';return}
    if(!o.exp){o.el.textContent='∞';return}
    if(ms<=0){o.el.textContent='منقضی شده';o.el.style.color='#ffb020';return}
    o.el.textContent=leftOf(+o.exp);
  });
}
setInterval(tickCd,1000);

var OPN = D.operators || {};
var FPS = D.fingerprints || {};
function opFa(id){ return (OPN[id]||{}).fa || ''; }
function fpFa(id){ return (FPS[id||'chrome']||{}).fa || (id||'chrome'); }
var nf=$('nt-fp');if(nf)nf.textContent=fpFa((D.users&&D.users[0]||{}).fp);
function statusOf(g){
  var total=(g.up||0)+(g.down||0);
  if (g.expiry && Date.now()>=g.expiry) return ['exp','منقضی شده'];
  if (g.quota>0 && total>=g.quota) return ['exp','اتمام حجم'];
  return ['on','فعال'];
}

/* هشدار انقضا / اتمام حجم */
(function(){
  var bad=D.users.filter(function(g){return statusOf(g)[0]==='exp'});
  if(!bad.length)return;
  var w=$('warnbox');
  var names=bad.map(function(g){return esc(g.name)}).join('، ');
  w.innerHTML='<div class="warnb"><svg class="icn"><use href="#i-warn"></use></svg><span><b>هشدار:</b> اشتراک '+names+' منقضی شده یا حجم آن به پایان رسیده است. برای تمدید با <a href="'+esc(D.telegram||'#')+'" target="_blank">پشتیبانی تلگرام</a> در تماس باشید.</span></div>';
})();

/* کارت هر کاربر */
var box = $('users');
var CIRC = 2*Math.PI*37;
D.users.forEach(function(g, gi){
  var pct = g.quota ? Math.min(100, Math.round((g.up+g.down)*100/g.quota)) : 0;
  var stt = statusOf(g);
  var c = document.createElement('div'); c.className = 'card';
  var h = '<h2><span class="hic"><svg class="icn"><use href="#i-user"></use></svg></span><span class="uhead"><span class="uav">'+esc((g.name[0]||'?').toUpperCase())+'</span><span class="un">'+(multi?esc(g.name):'${_k(245)}‌های شما')+'</span></span> <span class="ln"></span><span class="conns'+((g.conns||0)>0?' on':'')+'" id="conns-'+gi+'" title="افراد آنلاین (بر اساس IP یکتا)"><i></i>متصل: '+faN(g.conns||0)+' / '+faN(g.maxConn||10)+'</span><span class="stt '+stt[0]+'">'+stt[1]+'</span><span class="badge">'+faN(g.links.length)+' لینک</span></h2>';
  if (g.operator && opFa(g.operator)) h += '<div style="margin:-4px 0 12px"><span class="chip" style="color:#93c5fd;border-color:rgba(124,58,237,.5)"><svg class="icn"><use href="#i-sim"></use></svg>مخصوص سیم‌کارت '+esc(opFa(g.operator))+'</span></div>';
  h += '<div class="ucard-top">';
  h += '<div class="uring"><svg viewBox="0 0 96 96"><defs><linearGradient id="rg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2563eb"/><stop offset="1" stop-color="#19c8ff"/></linearGradient></defs><circle class="bgc" cx="48" cy="48" r="37"/><circle class="fgc" id="ring-'+gi+'" cx="48" cy="48" r="37" stroke-dasharray="'+CIRC.toFixed(1)+'" stroke-dashoffset="'+CIRC.toFixed(1)+'"/></svg><div class="ulbl"><div><b id="ringp-'+gi+'">'+(g.quota?faN(pct)+'٪':'∞')+'</b><span>مصرف</span></div></div></div>';
  h += '<div class="ustats"><div class="strow" style="margin-bottom:0">';
  h += '<div class="st"><div class="l"><svg class="icn"><use href="#i-up"></use></svg>آپلود</div><div class="v" style="color:#7ee2b8">'+fmtB(g.up)+'</div></div>';
  h += '<div class="st"><div class="l"><svg class="icn"><use href="#i-down"></use></svg>دانلود</div><div class="v" style="color:#7db4ff">'+fmtB(g.down)+'</div></div>';
  h += '<div class="st"><div class="l">حجم کل</div><div class="v">'+(g.quota?fmtB(g.quota):'∞ نامحدود')+'</div></div>';
  h += '<div class="st"><div class="l">حجم باقی‌مانده</div><div class="v">'+(g.quota?fmtB(Math.max(0,g.quota-g.up-g.down)):'∞')+'</div></div>';
  h += '</div></div></div>';
  if (g.quota) h += '<div class="pb"><i style="width:'+pct+'%"></i></div><div style="font-size:10.5px;color:var(--mut);margin-bottom:11px">'+faN(pct)+'٪ مصرف شده از '+fmtB(g.quota)+'</div>';
  h += '<div class="strow"><div class="st" style="min-width:180px"><div class="l"><svg class="icn"><use href="#i-clock"></use></svg>زمان باقی‌مانده (زنده)</div><div class="v" style="font-size:13px" data-cd="'+(g.expiry||0)+'">'+leftOf(g.expiry)+'</div></div>' +
       (g.speed?'<div class="st"><div class="l"><svg class="icn"><use href="#i-zap"></use></svg>محدودیت سرعت</div><div class="v">'+faN(g.speed)+' Mb/s</div></div>':'') + '</div>';

  h += '<div id="links-'+gi+'"></div>';
  c.innerHTML = h;
  var ring=c.querySelector('#ring-'+gi);
  if(ring){var off=CIRC-(CIRC*(g.quota?pct:0)/100);if(!g.quota&&pct===0)off=CIRC;ring.setAttribute('stroke-dashoffset',String(off));}
  CD.push({el:c.querySelector('[data-cd]'),exp:g.expiry||0,hold:g.holdMs||0});
  var lk = c.querySelector('#links-'+gi);
  var EXLBL = (function(){ var FAN={de:'آلمان',fr:'فرانسه',ch:'سوئیس',nl:'هلند',se:'سوئد',fi:'فنلاند',it:'ایتالیا',tr:'ترکیه',gb:'انگلیس',uk:'انگلیس',us:'آمریکا',au:'استرالیا',ca:'کانادا',es:'اسپانیا',at:'اتریش',pl:'لهستان',ru:'روسیه',jp:'ژاپن',sg:'سینگاپور',br:'برزیل',in:'هند',ae:'امارات'}; var o=[],seen={}; (g.links||[]).forEach(function(l){ var m2=/-EX-([^#]+)/.exec(l.tag||''); if(!m2) return; var v=''; try{v=decodeURIComponent(m2[1]);}catch(e){v=m2[1];} var m3=/^(.+?)([A-Z]{2})(?:-\d)?$/.exec(v); if(m3&&m3[1]){ var cc=m3[2].toLowerCase(); v=(FAN[cc]?FAN[cc]:m3[2]); } if(!seen[v]){seen[v]=1;o.push(v);} }); return o.length?' — '+o.join(' ، '):''; })();
  var lastKind = null;
  g.links.forEach(function(l){
    /* سرگروه هر ${_k(245)}: IP = اتصال مستقیم به آی‌پی کلادفلر، EX = خروجی مشخص، بقیه = اصلی */
    var kind = l.tag.indexOf('-IP-') > 0 ? 'ip' : (l.tag.indexOf('-EX-') > 0 ? 'ex' : 'main');
    if (kind !== lastKind) {
      var hd = document.createElement('div');
      var ktxt = kind === 'ip' ? 'اتصال مستقیم IP — برای وقتی دامنه باز نمی‌شود (سامسونگ/وای‌فای)' : (kind === 'ex' ? 'خروجی‌های اختصاصی' + EXLBL + ' — هر کانفیگ فقط از خروجی خودش برای سایت‌های پشت کلادفلر؛ بقیهٔ سایت‌ها خودکار از مسیر اصلی وصل می‌شوند' : '${_k(245)}‌های اصلی');
      var kcl = kind === 'ip' ? 'k-ip' : (kind === 'ex' ? 'k-ex' : '');
      hd.className = 'ltag ' + kcl;
      hd.innerHTML = '<span class="kind">' + (kind === 'ip' ? 'IP' : (kind === 'ex' ? 'EX' : 'اصلی')) + '</span><span>' + ktxt + '</span><span class="lbar"></span>';
      lk.appendChild(hd);
      lastKind = kind;
    }
    var d = document.createElement('div'); d.className='lb';
    d.innerHTML = '<code dir="ltr"></code>';
    d.querySelector('code').textContent = l.uri;
    var b1=document.createElement('span');b1.className='cp';b1.innerHTML='<svg class="icn"><use href="#i-qr"></use></svg>QR';
    b1.onclick=function(){
      var q=$('qbox');q.innerHTML='';
      makeQr(l.uri,q);
      $('mask').classList.remove('hide');
    };
    var b2=document.createElement('span');b2.className='cp';b2.innerHTML='<svg class="icn"><use href="#i-copy"></use></svg>کپی';
    b2.onclick=function(){copy(l.uri,'لینک کپی شد')};
    d.appendChild(b1);d.appendChild(b2);
    lk.appendChild(d);
  });
  box.appendChild(c);
});
tickCd();

/* ---------- متصلین زنده (تازه‌سازی هر ۳۰ ثانیه) و ${_k(244)} تلگرام ---------- */
(function(){
  var tk='';
  try{ tk=new URLSearchParams(location.search).get('token')||'' }catch(e){}
  if(!tk) return;
  function tickLive(){
    fetch('/sub?token='+encodeURIComponent(tk)+'&live=1',{cache:'no-store'}).then(function(r){return r.json()}).then(function(j){
      if(!j||!j.live)return;
      D.users.forEach(function(g,gi){
        var el=document.getElementById('conns-'+gi); if(!el)return;
        var v=(j.live[g.name]||{}).conns||0;
        el.className='conns'+(v>0?' on':'');
        el.innerHTML='<i></i>متصل: '+faN(v)+' / '+faN((j.live[g.name]||{}).maxConn||5);
      });
    }).catch(function(){});
  }
  setInterval(tickLive,30000); setTimeout(tickLive,4000);
  /* ریپل دکمه‌ها */
  document.addEventListener('pointerdown',function(e){
    var b=e.target&&e.target.closest?e.target.closest('.btn,.cp'):null; if(!b)return;
    try{
      var r=b.getBoundingClientRect(); var s=document.createElement('span'); s.className='ripple';
      var d=Math.max(r.width,r.height); s.style.width=s.style.height=d+'px';
      s.style.left=(e.clientX-r.left-d/2)+'px'; s.style.top=(e.clientY-r.top-d/2)+'px';
      b.appendChild(s); setTimeout(function(){s.remove()},700);
    }catch(err){}
  },{passive:true});

})();

$('mask').onclick = function(){ this.classList.add('hide') };
</script>
<script id="god-banner">
(function(){
  function show(j){
    var a=j&&j.announce&&j.announce.on?j.announce.text:'', m=j&&j.maint&&j.maint.on?j.maint.text:'';
    var el=document.getElementById('god-banner-bar'), txt=m||a;
    if(!txt){ if(el) el.remove(); return; }
    if(!el){ el=document.createElement('div'); el.id='god-banner-bar'; document.body.insertBefore(el,document.body.firstChild); }
    el.className=m?'maint':''; el.textContent=(m?'🛠 ':'📣 ')+txt;
  }
  function poll(){ fetch('/_my/banner').then(function(r){return r.json();}).then(show).catch(function(){}); }
  setTimeout(poll,800); setInterval(poll,60000);
})();

</script>
</body>
</html>`;
var yt = null;
var ge = 0;
var et = null;
var Rt = 0;
var ga = 45000;
var an = 45000;
var Ne = [443, 2053, 2083, 2087, 2096, 8443, 2054, 2084];
var Oe = [80, 8080, 8880, 2052, 2082, 2086, 2095, 8081];
function Ht(a2474, a2475) {
  if (!Array.isArray(a2474)) {
    return a2475.slice();
  }
  let a2477 = [];
  for (let a2499 of a2474) {
    let a2500 = +a2499;
    if (a2500 >= 1 && a2500 <= 65535 && a2477.indexOf(a2500) < 0) {
      a2477.push(a2500);
    }
  }
  if (a2477.length) {
    return a2477;
  } else {
    return a2475.slice();
  }
}
function se(a2504, a2505) {
  let a2507 = [];
  (Array.isArray(a2504) ? a2504 : []).forEach(function (a2518) {
    a2518 = Y(a2518);
    if (a2518 && a2507.indexOf(a2518) < 0 && a2507.length < (a2505 || 30)) {
      a2507.push(a2518);
    }
  });
  return a2507;
}
function bt(a2522, a2523, a2524) {
  return Object.assign({
    name: a2522,
    uuid: a2523 || crypto.randomUUID(),
    subToken: pt(10),
    quota: 0,
    expiry: 0,
    speed: 0,
    ports: [],
    operator: "",
    fp: "chrome",
    maxConn: 10,
    enabled: true,
    note: "",
    createdAt: Date.now()
  }, a2524 || {});
}
async function I(a2528, a2529) {
  let a2531 = Date.now();
  if (!a2529 && et && a2531 - Rt < an) {
    return et;
  }
  let a2532 = null;
  let a2533 = false;
  if (a2528.KV) {
    let a2588 = await st(a2528, kt, 2);
    if (a2588.ok) {
      a2532 = a2588.v;
    } else {
      a2533 = true;
    }
  }
  if (a2533 && et) {
    Rt = a2531;
    return et;
  }
  let a2534;
  if (a2532 && Array.isArray(a2532.users)) {
    a2534 = a2532;
  } else {
    let a2589 = (a2528.UUID || "").split(_k(133)).map(function (a2591) {
      return a2591.trim().toLowerCase();
    }).filter(ve);
    let a2590 = ["main", "user2", "user3", "user4", "user5"];
    a2534 = {
      users: a2589.slice(0, 5).map(function (a2592, a2593) {
        return bt(a2590[a2593] || "user" + (a2593 + 1), a2592);
      })
    };
    if (a2528.KV && !a2533 && a2534.users.length) {
      try {
        E(_k(68));
        await a2528.KV.put(kt, JSON.stringify(a2534));
      } catch (a2594) {
        R(a2594);
      }
    }
  }
  et = a2534;
  Rt = a2531;
  return a2534;
}
async function lt(a2611, a2612) {
  if (!a2611.KV) {
    throw new Error(_k(70));
  }
  await ie(a2611, kt, JSON.stringify({
    users: a2612.users,
    updatedAt: Date.now()
  }), 4);
  et = {
    users: a2612.users
  };
  Rt = Date.now();
}
async function ce(a2619, a2620) {
  let a2622 = Date.now();
  if (!a2620 && yt && a2622 - ge < ga) {
    return yt;
  }
  let a2623 = null;
  let a2624 = false;
  if (a2619.KV) {
    let a2699 = await st(a2619, mt, 2);
    if (a2699.ok) {
      a2623 = a2699.v;
    } else {
      a2624 = true;
    }
  }
  let a2625 = (a2619[_k(264)] || a2619.PROXY_IP || "").split(_k(133)).map(Y).filter(Boolean);
  if (a2623 && !a2623.v) {
    let a2706 = {
      v: 2,
      panelPass: a2623.panelPass || a2619.PANEL_PASS || "god",
      subToken: a2623.subToken || a2619.SUB_TOKEN || pt(12),
      [_k(39)]: Array.isArray(a2623[_k(39)]) && a2623[_k(39)].length ? a2623[_k(39)].map(Y).filter(Boolean) : a2625.length ? a2625.slice() : he.slice(),
      addresses: Array.isArray(a2623.addresses) ? a2623.addresses.map(Y).filter(Boolean) : [],
      tlsPorts: Ne.slice(),
      plainPorts: Oe.slice(),
      telegram: a2623.telegram || z,
      tgBot: "",
      tgBotSecret: "",
      tgBotHookToken: "",
      tgBotUser: null,
      tgBotUrl: "",
      tgBotAdmin: 0,
      updatedAt: Date.now()
    };
    let a2707 = await I(a2619);
    if (!a2707.users.length) {
      let a2708 = (Array.isArray(a2623.uuids) ? a2623.uuids : []).map(function (a2709) {
        return String(a2709).toLowerCase();
      }).filter(ve);
      if (!a2708.length) {
        a2708.push(crypto.randomUUID());
      }
      a2707.users = a2708.map(function (a2718, a2719) {
        return bt(a2719 === 0 ? "main" : "user" + (a2719 + 1), a2718);
      });
      if (a2619.KV) {
        try {
          E(_k(68));
          await a2619.KV.put(kt, JSON.stringify({
            users: a2707.users,
            updatedAt: Date.now()
          }));
        } catch (a2720) {
          R(a2720);
        }
      }
      et = a2707;
      Rt = Date.now();
    }
    if (a2619.KV) {
      try {
        E(_k(68));
        await a2619.KV.put(mt, JSON.stringify(a2706));
      } catch (a2721) {
        R(a2721);
      }
    }
    yt = a2706;
    ge = a2622;
    return a2706;
  }
  let a2626 = a2623 && a2623.v ? a2623 : {};
  let a2627 = {
    v: 2,
    panelPass: a2626.panelPass || a2619.PANEL_PASS || "god",
    subToken: a2626.subToken || a2619.SUB_TOKEN || pt(12),
    [_k(39)]: Array.isArray(a2626[_k(39)]) && a2626[_k(39)].length ? a2626[_k(39)].map(Y).filter(Boolean) : a2625.length ? a2625.slice() : he.slice(),
    addresses: Array.isArray(a2626.addresses) ? a2626.addresses.map(Y).filter(Boolean) : [],
    tlsPorts: Ht(a2626.tlsPorts, Ne),
    plainPorts: Ht(a2626.plainPorts, Oe),
    telegram: a2626.telegram || z,
    pxSeed2: a2626.pxSeed2 || 0,
    tgBot: String(a2626.tgBot || ""),
    tgBotSecret: String(a2626.tgBotSecret || ""),
    tgBotHookToken: String(a2626.tgBotHookToken || ""),
    tgBotUser: a2626.tgBotUser || null,
    tgBotUrl: String(a2626.tgBotUrl || ""),
    tgBotAdmin: +a2626.tgBotAdmin || 0,
    updatedAt: a2626.updatedAt || Date.now()
  };
  if (a2619.KV && a2623 && a2623.v && !a2627.pxSeed2) {
    a2627.pxSeed2 = 1;
    let a2722 = a2627[_k(39)].length;
    a2627[_k(39)] = se(gr.concat(a2627[_k(39)]), 30);
    if (a2627[_k(39)].length !== a2722) {
      try {
        E(_k(68));
        await a2619.KV.put(mt, JSON.stringify(Object.assign({}, a2627, {
          updatedAt: Date.now()
        })));
      } catch (a2726) {
        R(a2726);
      }
    }
  }
  if (a2619.KV && !a2623 && !a2624) {
    let a2727 = await I(a2619);
    if (!a2727.users.length) {
      a2727.users = [bt("main")];
      try {
        E(_k(68));
        await a2619.KV.put(kt, JSON.stringify({
          users: a2727.users,
          updatedAt: Date.now()
        }));
      } catch (a2728) {
        R(a2728);
      }
      et = a2727;
      Rt = Date.now();
    }
    try {
      E(_k(68));
      await a2619.KV.put(mt, JSON.stringify(a2627));
    } catch (a2729) {
      R(a2729);
    }
  }
  a2627.setupMode = !a2627.panelPass;
  yt = a2627;
  ge = a2622;
  return a2627;
}
async function W(a2731, a2732) {
  if (!a2731.KV) {
    throw new Error(_k(70));
  }
  let a2734 = {
    v: 2,
    panelPass: a2732.panelPass,
    subToken: a2732.subToken,
    [_k(39)]: a2732[_k(39)],
    addresses: a2732.addresses,
    tlsPorts: a2732.tlsPorts,
    plainPorts: a2732.plainPorts,
    telegram: a2732.telegram,
    pxSeed2: 1,
    tgBot: a2732.tgBot || "",
    tgBotSecret: a2732.tgBotSecret || "",
    tgBotHookToken: a2732.tgBotHookToken || "",
    tgBotUser: a2732.tgBotUser || null,
    tgBotUrl: a2732.tgBotUrl || "",
    tgBotAdmin: +a2732.tgBotAdmin || 0,
    updatedAt: Date.now()
  };
  await ie(a2731, mt, JSON.stringify(a2734), 4);
  a2734.setupMode = false;
  yt = a2734;
  ge = Date.now();
}
async function Ue(a2740, a2741) {
  let a2743 = await crypto.subtle.importKey(_k(228), ft.encode(String(a2740)), {
    name: "HMAC",
    hash: _k(232)
  }, false, ["sign"]);
  let a2744 = await crypto.subtle.sign("HMAC", a2743, ft.encode(String(a2741)));
  return _t(new Uint8Array(a2744)).slice(0, 32);
}
async function He(a2749) {
  let a2751 = Date.now() + 604800000;
  let a2752 = await Ue(a2749, a2751);
  return "pauth=" + a2751 + _k(17) + a2752 + "; Path=/; HttpOnly; SameSite=Lax; Max-Age=604800";
}
async function Ge(a2762, a2763) {
  if (!a2763.panelPass) {
    return false;
  }
  let a2765 = xr(a2762.headers.get("cookie")).pauth;
  if (!a2765) {
    return false;
  }
  let a2766 = a2765.indexOf(_k(17));
  if (a2766 < 1) {
    return false;
  }
  let a2767 = +a2765.slice(0, a2766);
  if (!a2767 || a2767 < Date.now()) {
    return false;
  }
  let a2768 = await Ue(a2763.panelPass, a2767);
  let a2769 = a2765.slice(a2766 + 1);
  if (a2768.length !== a2769.length) {
    return false;
  }
  let a2770 = 0;
  for (let a2784 = 0; a2784 < a2768.length; a2784++) {
    a2770 |= a2768.charCodeAt(a2784) ^ a2769.charCodeAt(a2784);
  }
  return a2770 === 0;
}
var Gt = new Map();
function ha(a2785) {
  let a2787 = Gt.get(a2785);
  if (a2787) {
    if (Date.now() - a2787.t > 60000) {
      Gt.delete(a2785);
      return false;
    } else {
      return a2787.n >= 8;
    }
  } else {
    return false;
  }
}
function ba(a2794) {
  let a2795 = Gt.get(a2794) || {
    n: 0,
    t: Date.now()
  };
  a2795.n++;
  a2795.t = Date.now();
  Gt.set(a2794, a2795);
}
function Qt(a2796, a2797, a2798, a2799, a2800, a2801, a2802, a2803) {
  let a2805 = new URLSearchParams();
  a2805.set(_k(176), _k(177));
  a2805.set(_k(178), a2799 ? _k(179) : _k(177));
  if (a2799) {
    a2805.set(_k(180), a2800);
    a2805.set(_k(181), _k(182));
  }
  a2805.set(_k(183), dt(a2803));
  a2805.set(_k(184), _k(185));
  a2805.set(_k(186), a2800);
  a2805.set(_k(187), _k(188) + (a2802 ? _k(89) + a2802 : ""));
  let a2806 = a2801 || _k(189) + (a2799 ? _k(190) : _k(191)) + _k(48) + a2798 + (a2797 === a2800 ? "" : _k(48) + a2797.replace(new RegExp(_k(192), _k(47)), ""));
  return _k(193) + a2796 + _k(194) + a2797 + _k(19) + a2798 + _k(88) + a2805.toString() + _k(195) + encodeURIComponent(a2806);
}
var va = {
  [_k(1)]: "nl22",
  [_k(2)]: "nl73",
  [_k(3)]: "nl105",
  "147.45.117.151": "nl151",
  "147.90.11.46": "nl146",
  "66.151.33.31": "nl31",
  "77.238.228.195": "nl195"
};
function ma(a2825) {
  let a2827 = String(a2825 || "").toLowerCase();
  if (new RegExp(_k(196), "").test(a2827)) {
    return va[a2827] || _k(197) + a2827.split(_k(17)).slice(2).join(_k(48));
  }
  let a2828 = a2827.match(new RegExp(_k(198), ""));
  if (a2828) {
    return _k(199) + a2828[1];
  }
  let a2829 = a2827.replace(new RegExp(_k(200), _k(47)), "").split(_k(17));
  if (a2829.length > 2 && a2829[1].length <= 3) {
    return (a2829[0] + _k(48) + a2829[1]).slice(0, 14);
  } else {
    return (a2829[0] || _k(201)).slice(0, 12);
  }
}
var xa = {
  NL: "هلند",
  IR: "ایران",
  DE: "آلمان",
  FR: "فرانسه",
  GB: "بریتانیا",
  US: "آمریکا",
  CA: "کانادا",
  SG: "سنگاپور",
  JP: "ژاپن",
  HK: "هنگ‌کنگ",
  KR: "کره جنوبی",
  TW: "تایوان",
  TR: "ترکیه",
  AE: "امارات",
  RU: "روسیه",
  RO: "رومانی",
  SE: "سوئد",
  FI: "فنلاند",
  NO: "نروژ",
  DK: "دانمارک",
  AT: "اتریش",
  BE: "بلژیک",
  IT: "ایتالیا",
  ES: "اسپانیا",
  PT: "پرتغال",
  PL: "لهستان",
  CH: "سوئیس",
  CZ: "چک",
  UA: "اوکراین",
  IN: "هند",
  BR: "برزیل",
  AU: "استرالیا",
  BG: "بلغارستان",
  GR: "یونان",
  HU: "مجارستان",
  SA: "عربستان",
  QA: "قطر",
  MY: "مالزی",
  ID: "اندونزی",
  VN: "ویتنام",
  TH: "تایلند",
  KZ: "قزاقستان",
  AM: "ارمنستان",
  GE: "گرجستان",
  AZ: "آذربایجان",
  LT: "لیتوانی",
  LV: "لتونی",
  EE: "استونی",
  AL: "آلبانی",
  RS: "صربستان",
  CY: "قبرس",
  IE: "ایرلند",
  IS: "ایسلند",
  LU: "لوکزامبورگ",
  NZ: "نیوزیلند",
  MX: "مکزیک",
  AR: "آرژانتین",
  ZA: "آفریقای جنوبی",
  EG: "مصر"
};
function ya(a2844) {
  if (!a2844 || a2844.length !== 2 || !new RegExp(_k(202), "").test(a2844)) {
    return "";
  } else {
    return String.fromCodePoint(a2844.toUpperCase().charCodeAt(0) + 127397, a2844.toUpperCase().charCodeAt(1) + 127397);
  }
}
var Ve = new Map();
async function wa(a2850) {
  try {
    let _6h = ((await (await fetch(_k(25) + encodeURIComponent(a2850) + _k(203), {
      headers: {
        accept: _k(27)
      },
      signal: AbortSignal.timeout(4000)
    })).json()).Answer || []).filter(function (_6i) {
      return _6i.type === 1;
    }).map(function (_6j) {
      return _6j.data;
    });
    if (_6h.length) {
      return _6h[0];
    } else {
      return "";
    }
  } catch {
    return "";
  }
}
async function Ke(a2869) {
  let a2871 = await (await fetch(_k(204) + a2869 + _k(205), {
    signal: AbortSignal.timeout(6000)
  })).json();
  const a2872 = {
    cc: "",
    fa: ""
  };
  a2872.flag = "";
  a2872.ip = a2869;
  if (!a2871 || a2871.status !== _k(206)) {
    return a2872;
  }
  let a2873 = String(a2871.countryCode || "").toUpperCase();
  return {
    cc: a2873,
    fa: xa[a2873] || a2871.country || "",
    flag: ya(a2873),
    ip: a2869
  };
}
async function ka(a2883) {
  let a2885 = String(a2883 || "").toLowerCase().trim();
  if (!a2885) {
    return {
      cc: "",
      fa: "",
      flag: ""
    };
  }
  let a2886 = Ve.get(a2885);
  if (a2886 && Date.now() - a2886.t < 21600000) {
    return a2886.v;
  }
  let a2887;
  try {
    if (new RegExp(_k(196), "").test(a2885)) {
      a2887 = await Ke(a2885);
    } else {
      let _6k = await wa(a2885);
      a2887 = _6k ? await Ke(_6k) : {
        cc: "",
        fa: "",
        flag: ""
      };
    }
  } catch {
    a2887 = {
      cc: "",
      fa: "",
      flag: ""
    };
  }
  Ve.set(a2885, {
    t: Date.now(),
    v: a2887
  });
  return a2887;
}
async function _godGeo4(pset) {
  const m = {};
  try {
    const l4 = ((pset && pset[_k(39)]) || []).slice(0, 4);
    await Promise.all(l4.map(async function (p) {
      try {
        m[p] = await ka(p);
      } catch (e) {}
    }));
  } catch (e) {}
  return m;
}
function _a(a2907, a2908) {
  let a2910 = [];
  (a2908.tlsPorts || []).forEach(function (_6l) {
    const _6m = {
      port: _6l,
      tls: true
    };
    a2910.push(_6m);
  });
  (a2908.plainPorts || []).forEach(function (_6n) {
    const _6o = {
      port: _6n,
      tls: false
    };
    a2910.push(_6o);
  });
  if (Array.isArray(a2907.ports) && a2907.ports.length) {
    return a2910.filter(function (_6p) {
      return a2907.ports.indexOf(_6p.port) > -1;
    });
  } else {
    return a2910;
  }
}
function Fe(a2929, a2930, a2931, aGEO) {
  let a2933 = Jt(a2929.operator);
  let a2934 = a2933 ? _k(48) + a2933.toUpperCase() : "";
  let a2935 = [a2931];
  for (let _6q of a2930.addresses) {
    if (_6q && a2935.indexOf(_6q) < 0) {
      a2935.push(_6q);
    }
  }
  let a2936 = _a(a2929, a2930);
  let a2937 = [];
  let a2938 = dt(a2929.fp);
  for (let _6r of a2935) {
    for (let _6s of a2936) {
      let _6t = _k(207) + a2934 + _k(48) + a2929.name + _k(48) + (_6s.tls ? _k(190) : _k(191)) + _k(48) + _6s.port + (_6r === a2931 ? "" : _k(48) + _6r.replace(new RegExp(_k(192), _k(47)), ""));
      a2937.push(Qt(a2929.uuid, _6r, _6s.port, _6s.tls, a2931, _6t, null, a2938));
    }
  }
  let a2939 = (a2936.find(function (_6u) {
    return _6u.tls;
  }) || {}).port || 0;
  if (a2939) {
    for (let _6w of be) {
      let _6x = _k(207) + a2934 + _k(48) + a2929.name + _k(208) + _6w;
      a2937.push(Qt(a2929.uuid, _6w, a2939, true, a2931, _6x, null, a2938));
    }
    let _6v = (a2930[_k(39)] || []).slice(0, 4);
    let _6wcc = {};
    for (let _6y of _6v) {
      let _lbl = '';
      const _g = aGEO && aGEO[_6y];
      if (_g && _g.cc) {
        const _n = (_6wcc[_g.cc] || 0) + 1;
        _6wcc[_g.cc] = _n;
        _lbl = (_g.flag || '') + _g.cc + (_n > 1 ? '-' + _n : '');
      }
      if (!_lbl) _lbl = ma(_6y);
      let _6z = _k(207) + a2934 + _k(48) + a2929.name + _k(209) + _lbl;
      a2937.push(Qt(a2929.uuid, a2931, a2939, true, a2931, _6z, _k(210) + encodeURIComponent(_6y), a2938));
    }
  }
  return a2937;
}
function rn(a3003) {
  return String(a3003).replace(new RegExp(_k(89), _k(47)), _k(143)).replace(new RegExp(_k(144), _k(47)), _k(145)).replace(new RegExp(_k(146), _k(47)), _k(147)).replace(new RegExp(_k(211), _k(47)), _k(212));
}
function Ca(a3005) {
  let a3007 = JSON.stringify(a3005).replace(new RegExp(_k(144), _k(47)), _k(213)).replace(new RegExp(_k(214), _k(47)), _k(214)).replace(new RegExp(_k(215), _k(47)), _k(215));
  return fa.split(_k(216)).join(a3007);
}
async function $e(a3008, a3009, a3010, a3011, a3012) {
  let a3014 = a3009.searchParams.get(_k(217)) || a3009.searchParams.get(_k(218)) || a3009.searchParams.get(_k(219)) || "";
  if (!a3014 && a3009.pathname.indexOf(_k(220)) === 0) {
    a3014 = a3009.pathname.slice(5);
  }
  if (!a3014) {
    return new Response(_k(221), {
      status: 404
    });
  }
  let a3015 = false;
  let a3016 = null;
  if (a3014 === a3011.subToken) {
    a3015 = true;
  } else {
    a3016 = a3012.users.find(function (_70) {
      return _70.subToken === a3014;
    });
  }
  if (!a3015 && !a3016) {
    a3012 = await I(a3010, true);
    a3016 = a3012.users.find(function (_71) {
      return _71.subToken === a3014;
    });
  }
  if (!a3015 && !a3016) {
    return new Response(_k(221), {
      status: 404
    });
  }
  let a3017 = a3009.hostname;
  if (a3009.searchParams.get(_k(222)) === _k(223)) {
    let _72 = await Mt(a3010);
    let _73 = _72.c || {};
    let _74 = _72.p || {};
    let _75 = {};
    (a3015 ? a3012.users.filter(function (_76) {
      return _76.enabled !== false;
    }) : [a3016]).forEach(function (_77) {
      _75[_77.name] = {
        conns: _74[_77.uuid] || 0,
        tunnels: _73[_77.uuid] || 0,
        maxConn: _77.maxConn || 10
      };
    });
    return g({
      ok: true,
      live: _75,
      t: Date.now()
    });
  }
  let a3018 = a3015 ? a3012.users.filter(function (_7b) {
    return _7b.enabled !== false;
  }) : [a3016];
  if (!a3018.length) {
    return new Response(_k(226), {
      status: 404
    });
  }
  let a3019 = [];
  let a3020 = await Mt(a3010);
  const _geo4 = await _godGeo4(a3011);
  for (let _7c of a3018) {
    let _7d = await nt(a3010, _7c.uuid);
    a3019.push({
      name: _7c.name,
      quota: _7c.quota || 0,
      expiry: _7c.expiry || 0,
      holdMs: _7c.holdMs || 0,
      speed: _7c.speed || 0,
      operator: _7c.operator || "",
      fp: dt(_7c.fp),
      maxConn: _7c.maxConn || 10,
      conns: a3020.p && a3020.p[_7c.uuid] || 0,
      tunnels: a3020.c && a3020.c[_7c.uuid] || 0,
      up: _7d.up,
      down: _7d.down,
      links: Fe(_7c, a3011, a3017, _geo4).map(function (_7e) {
        let _7f = _7e.indexOf(_k(195));
        return {
          tag: _7f > 0 ? decodeURIComponent(_7e.slice(_7f + 1)) : _k(227),
          uri: _7e
        };
      })
    });
  }
  let a3021 = {
    app: It,
    version: N,
    telegram: a3011.telegram || z,
    host: a3017,
    generatedAt: Math.floor(Date.now() / 30000) * 30000,
    operators: Zt,
    fingerprints: te,
    users: a3019,
    tlsCount: (a3011.tlsPorts || []).length,
    plainCount: (a3011.plainPorts || []).length,
    updatedAt: a3011.updatedAt || 0
  };
  let a3022 = a3009.searchParams.get(_k(228)) === _k(223);
  let a3023 = (a3008.headers.get(_k(229)) || "").toLowerCase();
  if (a3009.searchParams.get(_k(230)) === _k(223) || !a3022 && a3023.slice(0, 9) === _k(231)) {
    let _7g = Ca(a3021);
    let _7h = await crypto.subtle.digest(_k(232), ft.encode(_7g));
    let _7i = _k(211) + _t(new Uint8Array(_7h)).slice(0, 32) + _k(211);
    let _7j = _k(233);
    let _7k = a3008.headers.get(_k(234));
    if (_7k && _7k === _7i) {
      return new Response(null, {
        status: 304,
        headers: {
          etag: _7i,
          [_k(235)]: _7j
        }
      });
    } else {
      return new Response(_7g, {
        headers: {
          [_k(54)]: _k(236),
          [_k(235)]: _7j,
          etag: _7i
        }
      });
    }
  }
  /* هدرهای استاندارد اشتراک برای کلاینت‌های حرفه‌ای (Subscription-Userinfo و …) */
  let a3030 = 0;
  let a3031 = 0;
  let a3032 = 0;
  let a3033 = 0;
  a3019.forEach(function (_7n) {
    a3030 += _7n.up || 0;
    a3031 += _7n.down || 0;
    if (_7n.quota > 0) a3032 += _7n.quota;
    if (_7n.expiry > 0 && !(_7n.holdMs > 0) && (!a3033 || _7n.expiry < a3033)) a3033 = _7n.expiry;
  });
  const a3035 = { [_k(54)]: _k(237) };
  a3035["subscription-userinfo"] = "upload=" + a3030 + "; download=" + a3031 + (a3032 > 0 ? "; total=" + a3032 : "") + (a3033 > 0 ? "; expire=" + Math.floor(a3033 / 1000) : "");
  const a3036 = It + (a3016 && a3016.name ? " - " + a3016.name : "");
  a3035["profile-title"] = "base64:" + guB64(a3036);
  a3035["profile-update-interval"] = "6";
  a3035["support-url"] = a3011.telegram || z;
  a3035["profile-web-page-url"] = "https://" + a3017 + "/sub?token=" + encodeURIComponent(a3014) + "&web=1";
  const a3037 = _k(207) + (a3016 && a3016.name ? _k(48) + String(a3016.name).replace(/[^A-Za-z0-9_-]/g, "") : "");
  a3035["content-disposition"] = "attachment; filename=\"" + a3037 + "\"; filename*=UTF-8''" + encodeURIComponent(a3036);
  let a3024 = [];
  for (let _7l of a3019) {
    for (let _7m of _7l.links) {
      a3024.push(_7m.uri);
    }
  }
  if (a3022) {
    return new Response(a3024.join(_k(122)), { headers: a3035 });
  } else {
    return new Response(btoa(a3024.join(_k(122))), { headers: a3035 });
  }
}
var _d1mirrorAt = 0;
async function Qe(a3168, a3169, a3170, a3171, a3172, a3173) {
  let a3175 = a3168.headers.get(_k(166)) || _k(21);
  let a3176 = a3169.pathname;
  if (a3176 === "/api/session" && a3168.method === "GET") {
    let a3557 = a3168.cf && a3168.cf.colo || "";
    if (await Ge(a3168, a3171)) {
      return g({
        authed: true,
        host: a3169.origin,
        kvBound: !!a3170.KV,
        version: N,
        app: It,
        colo: a3557,
        entryIps: be.length,
        settings: {
          [_k(39)]: a3171[_k(39)],
          addresses: a3171.addresses,
          tlsPorts: a3171.tlsPorts,
          plainPorts: a3171.plainPorts,
          subToken: a3171.subToken,
          telegram: a3171.telegram
        }
      });
    } else {
      return g({
        authed: false,
        setup: !!a3171.setupMode,
        kvBound: !!a3170.KV,
        version: N,
        app: It,
        telegram: a3171.telegram || z,
        colo: a3557
      });
    }
  }
  if (a3176 === "/api/login" && a3168.method === _k(53)) {
    if (ha(a3175)) {
      return g({
        error: "تلاش زیاد — یک دقیقه صبر کنید"
      }, 429);
    }
    if (!a3171.panelPass) {
      return g({
        error: "پنل هنوز راه‌اندازی نشده است"
      }, 400);
    }
    let a3558 = await F(a3168);
    const a3559 = {
      ok: true
    };
    if (a3558 && a3558.pass === a3171.panelPass) {
      return g(a3559, 200, {
        "set-cookie": await He(a3171.panelPass)
      });
    } else {
      ba(a3175);
      return g({
        error: "رمز عبور اشتباه است"
      }, 401);
    }
  }
  const a3177 = {
    ok: true
  };
  if (a3176 === "/api/logout" && a3168.method === _k(53)) {
    return g(a3177, 200, {
      "set-cookie": "pauth=; Path=/; Max-Age=0"
    });
  }
  if (!(await Ge(a3168, a3171))) {
    return g({
      error: "unauthorized"
    }, 401);
  }
  if (a3176 === "/api/stats" && a3168.method === "GET") {
    let a3563 = await $r(a3170);
    Be(a3170, a3173, 480000);
    try {
      a3563.nodes = await kvGet(a3170, 'god_node_stats', {});
      const gnq = await kvGet(a3170, 'god_nodes', { nodes: [] });
      ((gnq && gnq.nodes) || []).forEach(function (nq) {
        if (a3563.nodes[nq.id]) a3563.nodes[nq.id].name = nq.name;
      });
    } catch (e) {}
    try {
      if (a3170.D1) {
        /* fix-13i: خطای گذرای D1 (بوت isolate سرد) → تا ۳ تلاش با فاصله، جلوی «D1 قطع» نمایشی */
        let r1 = null;
        for (let t13 = 0; t13 < 3 && !r1; t13++) {
          try {
            r1 = await a3170.D1.prepare('SELECT COUNT(*) AS n, COALESCE(SUM(up),0) AS tu, COALESCE(SUM(down),0) AS td FROM usage').first();
          } catch (e13) {
            if (t13 < 2) await new Promise(function (r13) { setTimeout(r13, 300 * (t13 + 1)); });
            else throw e13;
          }
        }
        await _godD1Boot();
        /* fix-13b: عدد امروز از state انباشته‌شده (حقیقت بین-آیزولیتی) */
        let _qs = null;
        try {
          const _qr = await a3170.D1.prepare('SELECT v FROM state WHERE k = ?1').bind('panel_d1stats').first();
          _qs = _qr ? JSON.parse(_qr.v) : null;
        } catch (e) {}
        if (!_qs) { try { _godD1QTick(); _qs = { rowsRead: _godD1q.rowsRead, rowsWritten: _godD1q.rowsWritten, hist: _godD1q.hist }; } catch (e) { _qs = null; } }
        a3563.d1 = { ok: true, usageRows: (r1 && r1.n) || 0, totalUp: (r1 && r1.tu) || 0, totalDown: (r1 && r1.td) || 0, today: { rowsRead: (_qs && _qs.rowsRead) || 0, rowsWritten: (_qs && _qs.rowsWritten) || 0 }, readLimit: 5000000, writeLimit: 100000, resetInMs: _godD1QReset(), hist: (_qs && Array.isArray(_qs.hist) ? _qs.hist.slice(-7) : []) };
        /* fix-13l: آینهٔ KV — isolate خراب هم d1 سالم برگرداند */
        try {
          if (Date.now() - _d1mirrorAt > 300000) {
            _d1mirrorAt = Date.now();
            const _raw13 = a3170.KV.__godKvRaw || a3170.KV;
            await _raw13.put('panel_d1mirror', JSON.stringify({ at: Date.now(), d: a3563.d1 })).catch(function () {});
          }
        } catch (e14a) {}
      }
    } catch (e13l) {
      /* fix-13l: D1 از این isolate در دسترس نیست → خواندن از آینهٔ KV */
      try {
        const _raw13b = a3170.KV.__godKvRaw || a3170.KV;
        const mv = await _raw13b.get('panel_d1mirror');
        const m = mv ? JSON.parse(mv) : null;
        if (m && m.d && m.d.ok && Date.now() - m.at < 86400000) a3563.d1 = Object.assign({}, m.d, { cached: true, cacheAt: m.at });
      } catch (e13m) {}
    }
    return g(a3563);
  }
  if (a3176 === "/api/users" && a3168.method === "GET") {
    let a3564 = [];
    let a3565 = await Mt(a3170);
    let a3564g = null;
    let a3564n = { assign: {} };
    try { a3564g = await godProfile(a3170); } catch (a3564e) {}
    try { a3564n = await godNodes(a3170); } catch (a3564f) {}
    let a3566 = 0;
    let a3567 = 0;
    let a3568 = 0;
    let a3569 = 0;
    let a3570 = 0;
    let a3571 = 0;
    let a3572 = Date.now();
    for (let a3574 of a3172.users) {
      let a3575 = await nt(a3170, a3574.uuid);
      let a3576 = a3575.up + a3575.down;
      a3566 += a3575.up;
      a3567 += a3575.down;
      if (a3574.quota > 0) {
        a3571 += a3574.quota;
      }
      if (a3574.enabled === false) {
        a3570++;
      } else if (a3574.expiry && a3572 >= a3574.expiry) {
        a3569++;
      }
      let a3577 = a3574.enabled !== false && (!a3574.expiry || !(a3572 >= a3574.expiry)) && (!(a3574.quota > 0) || !(a3576 >= a3574.quota));
      if (a3577) {
        a3568++;
      }
      a3564.push({
        name: a3574.name,
        uuid: a3574.uuid,
        subToken: a3574.subToken,
        quota: a3574.quota || 0,
        expiry: a3574.expiry || 0,
        speed: a3574.speed || 0,
        ports: a3574.ports || [],
        operator: a3574.operator || "",
        fp: dt(a3574.fp),
        enabled: a3574.enabled !== false,
        note: a3574.note || "",
        createdAt: a3574.createdAt || 0,
        up: a3575.up,
        down: a3575.down,
        total: a3576,
        pct: a3574.quota > 0 ? Math.min(100, Math.round(a3576 * 100 / a3574.quota)) : 0,
        live: a3577,
        conns: a3565.p && a3565.p[a3574.uuid] || 0,
        tunnels: a3565.c && a3565.c[a3574.uuid] || 0,
        maxConn: a3574.maxConn || 10,
        frag: !!(a3564g && a3564g.users[String(a3574.uuid).toLowerCase()]),
        node: (a3564n.assign && a3564n.assign[a3574.uuid]) || "",
        holdMs: a3574.holdMs || 0,
        holdBase: a3574.holdBase || 0
      });
    }
    const a3573 = {
      users: a3564,
      totals: {},
      serverTime: a3572,
      tlsPorts: a3171.tlsPorts,
      plainPorts: a3171.plainPorts,
      operators: Zt,
      fingerprints: te,
      host: a3169.hostname
    };
    a3573.totals.count = a3564.length;
    a3573.totals.active = a3568;
    a3573.totals.expired = a3569;
    a3573.totals.disabled = a3570;
    a3573.totals.quotaSum = a3571;
    a3573.totals.up = a3566;
    a3573.totals.down = a3567;
    return g(a3573);
  }
  if (a3176 === "/api/users" && a3168.method === _k(53)) {
    if (!a3170.KV) {
      return g({
        error: "این عملیات نیازمند اتصال KV است"
      }, 400);
    }
    a3172 = await I(a3170, true);
    let a3578 = await F(a3168);
    let a3579 = String(a3578 && a3578.name || "").trim();
    if (!/^[a-zA-Z0-9_-]{2,24}$/.test(a3579)) {
      return g({
        error: "نام کاربری: ۲ تا ۲۴ کاراکتر لاتین/عدد/خط تیره"
      }, 400);
    }
    if (a3172.users.some(function (a3590) {
      return a3590.name === a3579;
    })) {
      return g({
        error: "این نام قبلاً ثبت شده است"
      }, 400);
    }
    if (a3172.users.length >= 200) {
      return g({
        error: "حداکثر ۲۰۰ کاربر"
      }, 400);
    }
    let a3580 = Math.max(0, Math.min(1000000000000000, +a3578.quota || 0));
    let a3581 = Math.max(0, Math.min(4102444800000, +a3578.expiry || 0));
    let a3582 = Math.max(0, Math.min(10000, +a3578.speed || 0));
    let a3583 = Math.max(1, Math.min(50, Math.round(+a3578.maxConn || 10)));
    let a3584 = Ht(a3578.ports, []);
    let a3585 = String(a3578.note || "").slice(0, 200);
    let a3586 = Jt(a3578.operator);
    let a3587 = dt(a3578.fp);
    let a3588 = bt(a3579, null, {
      quota: a3580,
      expiry: a3581,
      speed: a3582,
      maxConn: a3583,
      ports: a3584,
      note: a3585,
      operator: a3586,
      fp: a3587
    });
    let a3588h = Math.max(0, Math.min(3660 * 86400000, Math.round(+a3578.hold || 0)));
    if (a3588h > 0) {
      a3588.holdMs = a3588h;
      a3588.holdBase = 0;
    }
    a3172.users.push(a3588);
    try {
      await lt(a3170, a3172);
    } catch (a3591) {
      a3172.users.pop();
      return g({
        error: J(a3591)
      }, 500);
    }
    const a3589 = {
      ok: true,
      user: a3588
    };
    return g(a3589);
  }
  let a3178 = a3176.match(/^\/api\/users\/([a-zA-Z0-9_-]{2,24})$/);
  if (a3178) {
    let a3593 = a3178[1];
    a3172 = await I(a3170, true);
    let a3594 = a3172.users.findIndex(function (a3596) {
      return a3596.name === a3593;
    });
    if (a3594 < 0) {
      return g({
        error: "کاربر پیدا نشد"
      }, 404);
    }
    let a3595 = a3172.users[a3594];
    if (a3168.method === _k(79)) {
      if (!a3170.KV) {
        return g({
          error: "این عملیات نیازمند اتصال KV است"
        }, 400);
      }
      let a3597 = await F(a3168);
      let a3598 = Object.assign({}, a3595);
      if ("quota" in a3597) {
        a3595.quota = Math.max(0, Math.min(1000000000000000, +a3597.quota || 0));
      }
      if ("expiry" in a3597) {
        a3595.expiry = Math.max(0, Math.min(4102444800000, +a3597.expiry || 0));
      }
      if ("speed" in a3597) {
        a3595.speed = Math.max(0, Math.min(10000, +a3597.speed || 0));
      }
      if ("maxConn" in a3597) {
        a3595.maxConn = Math.max(1, Math.min(50, Math.round(+a3597.maxConn || 10)));
      }
      if ("ports" in a3597) {
        a3595.ports = Ht(a3597.ports, []);
      }
      if ("note" in a3597) {
        a3595.note = String(a3597.note || "").slice(0, 200);
      }
      if ("operator" in a3597) {
        a3595.operator = Jt(a3597.operator);
      }
      if (_k(183) in a3597) {
        a3595.fp = dt(a3597.fp);
      }
      if ("enabled" in a3597) {
        a3595.enabled = !!a3597.enabled;
      }
      if ("hold" in a3597) {
        const hv = Math.max(0, Math.min(3660 * 86400000, Math.round(+a3597.hold || 0)));
        if (hv > 0) {
          if (a3595.holdMs !== hv) {
            a3595.holdMs = hv;
            a3595.holdBase = 0;
            try {
              const hb = await nt(a3170, a3595.uuid);
              a3595.holdBase = hb.up + hb.down;
            } catch (a3597e) {}
          }
        } else {
          a3595.holdMs = 0;
          a3595.holdBase = 0;
        }
      }
      if ("node" in a3597) {
        try {
          const gn = await godNodes(a3170);
          const nv = String(a3597.node || "");
          if (nv && gn.nodes.some(function (n3) { return n3.id === nv; })) {
            gn.assign[a3595.uuid] = nv;
          } else {
            delete gn.assign[a3595.uuid];
          }
          await kvSet(a3170, "god_nodes", gn);
          try { await nodesPush(a3170); } catch (a3597f) {}
        } catch (a3597e) {}
      }
      if ("frag" in a3597) {
        try {
          const gf = await godProfile(a3170);
          const fid = String(a3595.uuid).toLowerCase();
          if (a3597.frag) gf.users[fid] = true;
          else delete gf.users[fid];
          await kvSet(a3170, _k(239), { cfg: gf.cfg, users: gf.users });
        } catch (a3597g) {}
      }
      try {
        await lt(a3170, a3172);
      } catch (a3601) {
        a3172.users[a3594] = a3598;
        return g({
          error: J(a3601)
        }, 500);
      }
      const a3599 = {
        ok: true,
        user: a3595
      };
      return g(a3599);
    }
    if (a3168.method === _k(82)) {
      if (!a3170.KV) {
        return g({
          error: "این عملیات نیازمند اتصال KV است"
        }, 400);
      }
      a3172.users.splice(a3594, 1);
      try {
        await lt(a3170, a3172);
      } catch (a3604) {
        return g({
          error: J(a3604)
        }, 500);
      }
      try {
        if (a3170.KV) {
          E("d");
          await a3170.KV.delete(Ut(a3595.uuid));
        }
      } catch (a3605) {
        R(a3605);
      }
      Ce(a3595.uuid);
      return g({
        ok: true
      });
    }
    if (a3168.method === _k(53)) {
      if (!a3170.KV) {
        return g({
          error: "این عملیات نیازمند اتصال KV است"
        }, 400);
      }
      let a3606 = await F(a3168);
      let a3607 = a3606 && a3606.action || "";
      if (a3607 === "toggle") {
        a3595.enabled = a3595.enabled === false;
      } else if (a3607 === "reset") {
        Ce(a3595.uuid);
        try {
          E(_k(68));
          await a3170.KV.put(Ut(a3595.uuid), JSON.stringify({
            up: 0,
            down: 0
          }));
        } catch (a3609) {
          R(a3609);
        }
      } else if (a3607 === "regen-uuid") {
        a3595.uuid = crypto.randomUUID();
      } else if (a3607 === "regen-sub") {
        a3595.subToken = pt(10);
      } else {
        return g({
          error: "عملیات نامشخص"
        }, 400);
      }
      try {
        await lt(a3170, a3172);
      } catch (a3610) {
        return g({
          error: J(a3610)
        }, 500);
      }
      const a3608 = {
        ok: true,
        user: a3595
      };
      return g(a3608);
    }
  }
  if (a3176 === "/api/userlinks" && a3168.method === "GET") {
    let a3617 = a3169.searchParams.get("name") || "";
    let a3618 = a3172.users.find(function (a3620) {
      return a3620.name === a3617;
    });
    if (!a3618) {
      a3172 = await I(a3170, true);
      a3618 = a3172.users.find(function (a3622) {
        return a3622.name === a3617;
      });
    }
    if (!a3618) {
      return g({
        error: "کاربر پیدا نشد"
      }, 404);
    }
    const _geo4u = await _godGeo4(a3171);
    let a3619 = Fe(a3618, a3171, a3169.hostname, _geo4u).map(function (a3632) {
      let a3634 = a3632.indexOf(_k(195));
      return {
        name: a3634 > 0 ? decodeURIComponent(a3632.slice(a3634 + 1)) : _k(227),
        uri: a3632
      };
    });
    return g({
      name: a3618.name,
      uuid: a3618.uuid,
      links: a3619,
      subUrl: a3169.origin + "/sub?token=" + a3618.subToken,
      webUrl: a3169.origin + "/sub?token=" + a3618.subToken + "&web=1",
      botUrl: a3171 && a3171.tgBotUser ? "https://t.me/" + (a3171.tgBotUser.username || a3171.tgBotUser) + "?start=" + a3618.subToken : ""
    });
  }
  if (a3176 === "/api/settings" && a3168.method === _k(53)) {
    let a3636 = (await F(a3168)) || {};
    if (["tlsPorts", "plainPorts", "telegram", "subToken"].some(function (a3637) {
      return a3637 in a3636;
    })) {
      return g({
        error: _k(265)
      }, 403);
    }
    if ("pass" in a3636) {
      if (!a3170.KV) {
        return g({
          error: "تغییر رمز نیازمند اتصال KV است"
        }, 400);
      }
      let a3638 = String(a3636.pass || "").trim();
      if (a3638.length < 5 || a3638.length > 64) {
        return g({
          error: "رمز باید ۵ تا ۶۴ کاراکتر باشد"
        }, 400);
      }
      try {
        const a3640 = {
          panelPass: a3638
        };
        await W(a3170, Object.assign({}, a3171, a3640));
      } catch (a3641) {
        return g({
          error: J(a3641)
        }, 500);
      }
      const a3639 = {
        ok: true
      };
      return g(a3639);
    }
    if (Array.isArray(a3636[_k(39)]) || Array.isArray(a3636.addresses)) {
      if (!a3170.KV) {
        return g({
          error: "این عملیات نیازمند اتصال KV است"
        }, 400);
      }
      let a3644 = Object.assign({}, a3171);
      let a9664 = false;
      if (Array.isArray(a3636[_k(39)])) {
        a3644[_k(39)] = se(a3636[_k(39)], 30);
        a9664 = true;
      }
      if (Array.isArray(a3636.addresses)) {
        a3644.addresses = se(a3636.addresses, 30);
      }
      try {
        await W(a3170, a3644);
      } catch (a3648) {
        return g({
          error: J(a3648)
        }, 500);
      }
      if (a9664) {
        try {
          await nodesPush(a3170, a3644);
        } catch (a9665) {}
      }
      const a3645 = {
        ok: true,
        [_k(39)]: a3644[_k(39)],
        addresses: a3644.addresses
      };
      return g(a3645);
    }
    return g({
      error: "درخواست نامعتبر است"
    }, 400);
  }
  if (a3176 === "/api/proxytest" && a3168.method === _k(53)) {
    let a9660 = (await F(a3168)) || {};
    let a9661 = Array.isArray(a9660.addresses) && a9660.addresses.length ? se(a9660.addresses, 30) : se((a3171 && a3171[_k(39)]) || [], 30);
    const a9662 = {};
    await Promise.all(a9661.map(async function (a9663) {
      a9662[a9663] = await proxyProbe(a9663);
    }));
    return g({
      ok: true,
      results: a9662
    });
  }
  if (a3176 === "/api/secret" && a3168.method === _k(53)) {
    if (!a3170.KV) {
      return g({
        error: "این عملیات نیازمند KV است"
      }, 400);
    }
    let a3657 = await F(a3168);
    if (a3657.action === "pass") {
      let a3658 = String(a3657.value || "").trim();
      if (a3658.length < 5 || a3658.length > 64) {
        return g({
          error: "رمز باید ۵ تا ۶۴ کاراکتر باشد"
        }, 400);
      }
      try {
        const a3660 = {
          panelPass: a3658
        };
        await W(a3170, Object.assign({}, a3171, a3660));
      } catch (a3661) {
        return g({
          error: J(a3661)
        }, 500);
      }
      const a3659 = {
        ok: true
      };
      return g(a3659);
    }
    if (a3657.action === "subtoken") {
      return g({
        error: "تغییر توکن اشتراک مدیر قفل شده است"
      }, 403);
    } else {
      return g({
        error: "unknown action"
      }, 400);
    }
  }
  if (a3176 === "/api/geoip" && a3168.method === _k(53)) {
    let a3662 = await F(a3168);
    let a3663 = Array.isArray(a3662.hosts) ? a3662.hosts.map(Y).filter(Boolean).slice(0, 40) : [];
    let a3664 = {};
    await Promise.all(a3663.map(async function (a3665) {
      a3664[a3665] = await ka(a3665);
    }));
    return g({
      ok: true,
      geo: a3664
    });
  }
  if (a3176 === "/api/proxytest" && a3168.method === _k(53)) {
    let a3669 = await F(a3168);
    let a3670 = me(Y(a3669[_k(160)]));
    if (!a3670.h) {
      return g({
        error: "empty"
      }, 400);
    }
    let a3671 = Date.now();
    try {
      const a3672 = {
        hostname: a3670.h,
        port: a3670.p || 443
      };
      let a3673 = Wa(a3672);
      await a3673.opened;
      try {
        a3673.close();
      } catch {}
      return g({
        ok: true,
        ms: Date.now() - a3671
      });
    } catch (a3674) {
      return g({
        ok: false,
        err: String(a3674 && a3674.message || a3674)
      });
    }
  }
  const a3179 = {
    connected: !!a3171.tgBot,
    bot: a3171.tgBotUser || null,
    admin: a3171.tgBotAdmin || 0,
    webhook: a3171.tgBotUrl || "",
    channel: a3171.telegram || z
  };
  if (a3176 === "/api/tgbot" && a3168.method === "GET") {
    return g(a3179);
  }
  if (a3176 === "/api/tgbot" && a3168.method === _k(53)) {
    if (!a3170.KV) {
      return g({
        error: "این عملیات نیازمند اتصال KV است"
      }, 400);
    }
    let a3682 = (await F(a3168)) || {};
    const a3683 = {
      drop_pending_updates: false
    };
    if (a3682.action === "disconnect") {
      if (a3171.tgBot) {
        await rt(a3171.tgBot, "deleteWebhook", a3683);
      }
      a3171.tgBot = "";
      a3171.tgBotSecret = "";
      a3171.tgBotHookToken = "";
      a3171.tgBotUser = null;
      a3171.tgBotUrl = "";
      a3171.tgBotAdmin = 0;
      await W(a3170, a3171);
      return g({
        ok: true,
        connected: false
      });
    }
    if (a3682.action === "reset-admin") {
      a3171.tgBotAdmin = 0;
      await W(a3170, a3171);
      return g({
        ok: true,
        admin: 0
      });
    }
    let a3684 = pa(a3682.token);
    if (!/^\d{2,}:[0-9A-Za-z_\-]{20,}$/.test(a3684)) {
      return g({
        error: "فرمت توکن درست نیست — توکن واقعی شکل 123456789:AAHxxx است و دونقطه دارد؛ آن را کامل و بدون تغییر از @BotFather کپی کنید"
      }, 400);
    }
    let a3685 = await rt(a3684, "getMe", {});
    if (!a3685.ok || !a3685.result) {
      return g({
        error: "تلگرام این توکن را قبول نکرد: " + (a3685.error || "نامشخص")
      }, 400);
    }
    let a3686 = pt(16);
    let a3687 = pt(24);
    let a3688 = a3169.origin + "/tgbot/" + a3686;
    let a3689 = await rt(a3684, "setWebhook", {
      url: a3688,
      secret_token: a3687,
      allowed_updates: [_k(29), "callback_query"],
      drop_pending_updates: true
    });
    const a3690 = {
      id: a3685.result.id,
      username: a3685.result.username || "",
      first_name: a3685.result.first_name || ""
    };
    if (a3689.ok) {
      a3171.tgBot = a3684;
      a3171.tgBotSecret = a3686;
      a3171.tgBotHookToken = a3687;
      a3171.tgBotUser = a3690;
      a3171.tgBotUrl = a3688;
      a3171.tgBotAdmin ||= 0;
      await W(a3170, a3171);
      if (a3171.tgBotAdmin) {
        a3173.waitUntil(rt(a3684, "sendMessage", {
          chat_id: a3171.tgBotAdmin,
          text: "✅ ربات پنل GOD مجدداً وصل شد.\nبرای وضعیت پنل /status بزنید."
        }));
      }
      return g({
        ok: true,
        connected: true,
        bot: a3171.tgBotUser,
        webhook: a3688,
        admin: a3171.tgBotAdmin || 0
      });
    } else {
      return g({
        error: "ثبت webhook ناموفق بود: " + (a3689.error || "نامشخص")
      }, 400);
    }
  }
  return g({
    error: _k(221)
  }, 404);
}
async function qa(a3727, a3728, a3729) {
  let a3731 = await ce(a3729);
  let a3732 = a3728.pathname.slice(7);
  if (!a3731.tgBotSecret || a3732 !== a3731.tgBotSecret) {
    return new Response(_k(221), {
      status: 404
    });
  }
  let a3733 = a3727.headers.get("x-telegram-bot-api-secret-token") || "";
  if (a3731.tgBotHookToken && a3733 !== a3731.tgBotHookToken) {
    return new Response("forbidden", {
      status: 403
    });
  }
  if (a3727.method !== _k(53)) {
    return new Response("ok", {
      status: 200
    });
  }
  let a3734 = null;
  try {
    a3734 = await a3727.json();
  } catch {
    const a3754 = {
      ok: true
    };
    return g(a3754);
  }
  try {
    await Ka(a3729, a3731, a3734);
  } catch (a3758) {
    console.log("[god] tgbot err " + (a3758 && a3758.message || a3758));
  }
  const a3735 = {
    ok: true
  };
  return g(a3735);
}
var O = [{
  u: "godp_panel",
  t: "کانال رسمی GOD"
}];
var Xt = "pedy_hekmat";
var X = [{
  e: "👑",
  role: "سازنده",
  id: "pedy_hekmat"
}];
function v(a3759) {
  return String(a3759).replace(/[0-9]/g, function (a3763) {
    return "۰۱۲۳۴۵۶۷۸۹"[+a3763];
  });
}
function Aa(a3764) {
  a3764 = +a3764 || 0;
  if (a3764 >= 1073741824) {
    return v((a3764 / 1073741824).toFixed(2)) + " گیگابایت";
  } else if (a3764 >= 1048576) {
    return v((a3764 / 1048576).toFixed(1)) + " مگابایت";
  } else if (a3764 >= 1024) {
    return v((a3764 / 1024).toFixed(1)) + " کیلوبایت";
  } else {
    return v(a3764) + " بایت";
  }
}
function Ea(a3784) {
  try {
    return v(new Date(a3784 + 12600000).toISOString().slice(0, 10).replace(/-/g, _k(140)));
  } catch {
    return "—";
  }
}
function We(a3839) {
  return "tg_mem_" + a3839;
}
function Pa(a3855) {
  return !!a3855 && a3855.ok === 1 && a3855.ver === Xe;
}
function ja() {
  let a3951 = [];
  for (let a3960 = 0; a3960 < O.length; a3960 += 2) {
    a3951.push(O.slice(a3960, a3960 + 2).map(function (a3961) {
      return {
        text: "📢 " + a3961.t,
        url: "https://t.me/" + a3961.u
      };
    }));
  }
  const a3952 = {
    text: "✅ عضو شدم",
    callback_data: "joined"
  };
  const a3953 = {
    text: "🔄 بررسی مجدد",
    callback_data: "joined"
  };
  a3951.push([a3952, a3953]);
  return {
    inline_keyboard: a3951
  };
}
function Ra(a3962) {
  let a3964 = "🔐 <b>سلام " + Z(a3962) + " عزیز!</b>\n\n";
  a3964 += "برای ورود به ربات <b>GOD</b> باید واقعاً کانال رسمی عضو شوی:\n\n";
  O.forEach(function (a3988, a3989) {
    a3964 += v(a3989 + 1) + "️⃣ " + a3988.t + " — @" + a3988.u + _k(122);
  });
  a3964 += "\n⚠️ عضویت شما مستقیماً بررسی می‌شود — بدون عضویت واقعی کانال رسمی، دکمه‌ی «عضو شدم» عبور نمی‌کند.\n";
  a3964 += "\nبعد از عضویت، دکمه‌ی <b>«✅ عضو شدم»</b> را بزن.";
  return a3964;
}
function Ze(a3990, a3991) {
  const a3997 = {
    text: "🆘 پشتیبانی",
    callback_data: "support"
  };
  const a3998 = {
    text: "👥 سازندگان",
    callback_data: "builders"
  };
  let a3999 = [[a3997, a3998]];  const a4000 = {
    text: "📊 وضعیت پنل",
    callback_data: "status"
  };
  const a4001 = {
    text: "🆔 شناسه من",
    callback_data: "myid"
  };
  if (a3991) {
    a3999.push([{ text: "➕ ساخت کاربر", callback_data: "mkusr" }, { text: "👥 کاربران", callback_data: "ulist:0" }]);
    a3999.push([{ text: "🌐 نودها", callback_data: "bnodes" }, { text: "🧩 فرگمنت", callback_data: "bfrags" }]);
    a3999.push([a4000, a4001]);
  } else {
    a3999.push([{ text: "👤 حساب من", callback_data: "myacc" }]);
  }
  a3999.push([{
    text: "📢 کانال رسمی GOD",
    url: a3990.telegram || z
  }]);
  return {
    inline_keyboard: a3999
  };
}
function zt(a4002, a4003) {
  let a4007 = "✨ <b>سلام " + Z(a4002) + (a4003 ? " (مدیر)" : "") + " عزیز!</b>\n\n";
  a4007 += "به ربات رسمی <b>پنل GOD</b> خوش آمدی 🛡️\n\n";
  a4007 += "🆘 هر سوالی داشتی، پشتیبانی پاسخگو است\n\n";
  a4007 += "از منوی زیر انتخاب کن 👇";
  return a4007;
}
function nr(a4166) {
  let a4168 = String(a4166 || "");
  return a4168.indexOf("member list is inaccessible") > -1 || a4168.indexOf("not a member") > -1 || a4168.indexOf("chat not found") > -1;
}
async function Oa(a4179, a4180) {
  let a4182 = [];
  let a4183 = [];
  let a4184 = await Promise.all(O.map(function (a4204) {
    return rt(a4179, "getChatMember", {
      chat_id: _k(194) + a4204.u,
      user_id: a4180
    }).catch(function () {
      const a4205 = {
        ok: false,
        error: _k(142)
      };
      return a4205;
    });
  }));
  for (let a4206 = 0; a4206 < O.length; a4206++) {
    let a4207 = a4184[a4206];
    if (a4207.ok && a4207.result && a4207.result.status) {
      let a4208 = a4207.result.status;
      if (a4208 !== "member" && a4208 !== "administrator" && a4208 !== "creator") {
        a4182.push(O[a4206]);
      }
    } else {
      a4183.push({
        u: O[a4206].u,
        t: O[a4206].t,
        err: a4207.error || "",
        nc: nr(a4207.error)
      });
    }
  }
  const a4185 = {
    missing: a4182
  };
  a4185.failed = a4183;
  return a4185;
}
async function Ua(a4211, a4212) {
  let a4214 = await Promise.all(O.map(function (a4235) {
    return rt(a4211, "getChatMember", {
      chat_id: _k(194) + a4235.u,
      user_id: a4212
    }).catch(function () {
      const a4241 = {
        ok: false,
        error: _k(142)
      };
      return a4241;
    });
  }));
  return O.map(function (a4242, a4243) {
    let a4244 = a4214[a4243];
    if (a4244.ok && a4244.result && a4244.result.status) {
      let a4245 = a4244.result.status;
      let a4246 = a4245 === "member" || a4245 === "administrator" || a4245 === "creator";
      const a4247 = {
        u: a4242.u,
        ok: true,
        gate: true,
        member: a4246,
        status: a4245
      };
      return a4247;
    }
    return {
      u: a4242.u,
      ok: false,
      gate: false,
      nc: nr(a4244.error),
      err: a4244.error || ""
    };
  });
}
function Ha(a4251) {
  let a4253 = "🛠 <b>وضعیت اتصال ربات به کانال‌ها</b>\n\n";
  a4253 += "تا وقتی ربات داخل کانال رسمی اضافه نشود، تلگرام اجازه‌ی بررسی عضویت نمی‌دهد و گیت همه را بلاک می‌کند.\n\n";
  a4253 += "<b>راه اتصال (برای هر کانال ❌):</b>\n";
  a4253 += "1️⃣ کانال را باز کن → روی نام کانال بزن\n";
  a4253 += "2️⃣ «مدیریت کانال» → Administrators\n";
  a4253 += "3️⃣ «افزودن مدیر» → جستجو: @" + a4251 + _k(122);
  a4253 += "4️⃣ دسترسی‌ها پیش‌فرض بماند → ذخیره\n\n";
  a4253 += "بعد از هر کانال، دوباره <code>/gate</code> را بزن تا ✅ شود.";
  return a4253;
}
var Xe = 1;
var TGW = new Map();
function TGK(c) { return "w" + c; }
async function TGB(env, chatId) {
  try {
    const b = await kvGet(env, "tg_bind_" + chatId, null);
    if (!b || !b.uuid) return null;
    return (await I(env, true)).users.find(function (x) { return x.uuid === b.uuid; }) || null;
  } catch (e) { return null; }
}
async function TGU2(env, uuid) {
  const us = await I(env, true);
  const u = us.users.find(function (x) { return x.uuid === uuid; });
  return u ? { us: us, u: u } : null;
}
function TUkb(stt) {
  return { inline_keyboard: [
    [{ text: "🔄 به‌روزرسانی", callback_data: "myacc" }, { text: "📋 کانفیگ‌های من", callback_data: "mycfg" }],
    [{ text: "📖 راهنمای اتصال", callback_data: "guide" }],
    [{ text: "🎘 پشتیبانی", url: "https://t.me/" + Xt }],
    [{ text: "📢 کانال رسمی GOD", url: stt.telegram || z }]
  ] };
}
async function TGUI(env, stt, pub, u, showLinks, forUser) {
  let used = 0;
  try { const t = await nt(env, u.uuid); used = (t.up || 0) + (t.down || 0); } catch (e) {}
  let t2 = "👤 <b>" + Z(u.name) + "</b> " + (u.enabled === false ? "🔴 غیرفعال" : (u.expiry && Date.now() >= u.expiry ? "⏰ منقضی" : "🟢 فعال")) + "\n";
  t2 += "📊 حجم: " + (u.quota ? Aa(used) + " از " + Aa(u.quota) + " (" + v(Math.min(999, Math.round(used / u.quota * 100))) + "٪)" : Aa(used) + " — نامحدود") + "\n";
  t2 += "⏳ انقضا: " + (u.expiry ? Ea(u.expiry) + " (" + v(Math.max(0, Math.ceil((u.expiry - Date.now()) / 86400000))) + " روز)" : "بدون انقضا") + "\n";
  try {
    const gd = await godNodes(env);
    const nid = gd.assign[u.uuid];
    const nd = nid && gd.nodes.find(function (n) { return n.id === nid; });
    t2 += "🌐 نود: " + (nd ? Z(nd.name) + (nd.domain ? " (" + nd.domain + ")" : "") : "پنل اصلی") + "\n";
  } catch (e) {}
  if (showLinks) {
    t2 += "\n🔗 لینک اشتراک:\n<code>" + pub + "/sub?token=" + u.subToken + "</code>\n";
    if (stt.tgBotUser) t2 += forUser ? "\n🤖 لینک بات:\n<code>https://t.me/" + (stt.tgBotUser.username || stt.tgBotUser) + "?start=" + u.subToken + "</code>\n" : "\n🤖 لینک بات این کاربر — برای ارسال به خودش:\n<code>https://t.me/" + (stt.tgBotUser.username || stt.tgBotUser) + "?start=" + u.subToken + "</code>\n";
  }
  return t2;
}
function TUV(u, pg) {
  const id = u.uuid;
  return { inline_keyboard: [
    [{ text: "⏱ +۳۰ روز", callback_data: "uexp:" + id }, { text: "💾 +۱۰ گیگ", callback_data: "uqt:" + id }],
    [{ text: "⏱ تمدید دلخواه", callback_data: "uexpw:" + id }, { text: "💾 حجم دلخواه", callback_data: "uqtw:" + id }],
    [{ text: u.enabled === false ? "🟢 فعال‌سازی" : "🔴 غیرفعال", callback_data: "utog:" + id }, { text: "🧩 فرگمنت", callback_data: "ufrag:" + id }],
    [{ text: "🔗 لینک‌ها", callback_data: "ulnk:" + id }, { text: "🗑 حذف", callback_data: "udel:" + id }],
    [{ text: "← بازگشت", callback_data: "ulist:" + (pg || 0) }]
  ] };
}
async function TGWFIN(env, stt, pub, d, nid, send) {
  const us = await I(env, true);
  const nu = bt(d.name, null, {
    quota: Math.round((d.gb || 0) * 1073741824),
    expiry: d.days ? Date.now() + d.days * 86400000 : 0,
    speed: 0,
    maxConn: 10,
    ports: [],
    note: "ساخت با بات",
    operator: "",
    fp: "chrome"
  });
  us.users.push(nu);
  await lt(env, us);
  if (nid && nid !== "-") {
    try {
      const gd = await godNodes(env);
      if (gd.nodes.some(function (n) { return n.id === nid; })) {
        gd.assign[nu.uuid] = nid;
        await kvSet(env, "god_nodes", gd);
      }
    } catch (e) {}
  }
  try { nodesPush(env).catch(function () {}); } catch (e) {}
  const txt = "✅ <b>کاربر «" + Z(nu.name) + "» ساخته شد</b>\n\n" + (await TGUI(env, stt, pub, nu, true));
  return send(txt, { inline_keyboard: [[{ text: "👥 کاربران", callback_data: "ulist:0" }]] });
}
async function Ka(a4520, a4521, a4522) {
  let a4524 = a4521.tgBot;
  if (!a4524) {
    return;
  }
  let a4525 = a4522.message || a4522.edited_message;
  let a4526 = a4522.callback_query;
  let a4527 = 0;
  let a4528 = "";
  let a4529 = null;
  let a4530 = 0;
  if (a4525 && a4525.chat && a4525.chat.id > 0) {
    a4527 = a4525.chat.id;
    a4528 = String(a4525.text || "").trim();
    a4529 = a4525.from || null;
    a4530 = a4525.message_id || 0;
  } else if (a4526 && a4526.message && a4526.message.chat && a4526.message.chat.id > 0) {
    a4527 = a4526.message.chat.id;
    a4528 = String(a4526.data || "");
    a4529 = a4526.from || null;
    a4530 = a4526.message && a4526.message.message_id || 0;
  }
  if (!a4527) {
    return;
  }
  let a4531 = a4529 && (a4529.first_name || a4529.username) ? a4529.first_name || _k(194) + a4529.username : "دوست من";
  let a4532 = a4521.tgBotAdmin && a4527 === a4521.tgBotAdmin;
  let a4533 = "https://god-panel.workers.dev";
  try {
    let a5016 = new URL(a4521.tgBotUrl || "");
    if (a5016.hostname) {
      a4533 = "https://" + a5016.hostname;
    }
  } catch {}
  let a4534 = function (a5017, a5018) {
    return rt(a4524, a5017, a5018 || {});
  };
  let a4535 = function (a5019, a5020) {
    const a5021 = {
      is_disabled: true
    };
    return a4534("sendMessage", Object.assign({
      chat_id: a4527,
      text: a5019,
      parse_mode: "HTML",
      link_preview_options: a5021
    }, a5020 ? {
      reply_markup: a5020
    } : {}));
  };
  let a4536 = async function (a5023, a5024) {
    if (!a4530) {
      return a4535(a5023, a5024);
    }
    const a5025 = {
      is_disabled: true
    };
    let a5026 = await a4534("editMessageText", {
      chat_id: a4527,
      message_id: a4530,
      text: a5023,
      parse_mode: "HTML",
      link_preview_options: a5025,
      reply_markup: a5024 || undefined
    });
    if (a5026.ok) {
      return a5026;
    } else {
      return a4535(a5023, a5024);
    }
  };
  let a4537 = function (a5027, a5028) {
    if (a4526 && a4530) {
      return a4536(a5027, a5028);
    } else {
      return a4535(a5027, a5028);
    }
  };
  let a4538 = function (a5030, a5031) {
    if (a4526) {
      return a4534("answerCallbackQuery", {
        callback_query_id: a4526.id,
        text: a5030 || "",
        show_alert: !!a5031
      });
    } else {
      return null;
    }
  };
  let a4539 = Ze(a4521, a4532);
  let a4540 = Ra(a4531);
  let a4541 = ja();
  if (!a4521.tgBotAdmin) {
    if (a4526) {
      return a4538("اول یک پیام به ربات بفرست");
    } else {
      a4521.tgBotAdmin = a4527;
      await W(a4520, a4521);
      return a4535("🎉 خوش آمدی ادمین!\nاین ربات به پنل <b>GOD</b> وصل شد.\n\nمنوی کامل و دستورها:", Ze(a4521, true));
    }
  }
  let a4542 = true;
  if (!a4532) {
    let a5034 = await st(a4520, We(a4527), 1);
    a4542 = a5034.ok && Pa(a5034.v);
  }
  if (a4526) {
    if (!a4542) {
      if (a4528 === "joined") {
        let a5035 = await Oa(a4524, a4529 ? a4529.id : a4527);
        if (a5035.missing.length || a5035.failed.length) {
          let a5037 = "";
          if (a5035.missing.length) {
            a5037 += "⛔ هنوز عضو این کانال‌ها نشدی:\n";
            a5035.missing.forEach(function (a5040) {
              a5037 += "🔸 @" + a5040.u + _k(122);
            });
          }
          let a5038 = a5035.failed.filter(function (a5041) {
            return a5041.nc;
          });
          let a5039 = a5035.failed.filter(function (a5043) {
            return !a5043.nc;
          });
          if (a5038.length) {
            if (a5037) {
              a5037 += _k(122);
            }
            a5037 += "🛠 اتصال ربات به این کانال‌ها هنوز توسط مدیر کامل نشده — به‌زودی فعال می‌شود:\n";
            a5038.forEach(function (a5045) {
              a5037 += "🔸 @" + a5045.u + _k(122);
            });
          }
          if (a5039.length) {
            if (a5037) {
              a5037 += _k(122);
            }
            a5037 += "⏳ بررسی عضویت در این کانال‌ها موقتاً ممکن نشد:\n";
            a5039.forEach(function (a5046) {
              a5037 += "🔸 @" + a5046.u + _k(122);
            });
          }
          a5037 += "\nلطفاً بعداً دوباره «✅ عضو شدم» را بزن.";
          await a4538("⛔ تأیید نشد");
          return a4535(a5037, a4541);
        }
        await a4538("عضویت تأیید شد ✅");
        try {
          if (a4520.KV) {
            E(_k(68));
            await a4520.KV.put(We(a4527), JSON.stringify({
              ok: 1,
              ver: Xe,
              at: Date.now()
            }));
          }
        } catch (a5047) {
          R(a5047);
        }
        {
          const __jb = await TGB(a4520, a4527);
          if (__jb && !a4532) {
            return a4536("🔗 <b>حساب شما متصل شد!</b>\n\n" + (await TGUI(a4520, a4521, a4533, __jb, true, true)), TUkb(a4521));
          }
        }
        return a4536(zt(a4531, a4532), a4539);
      }
      return a4538("⛔ اول باید عضو کانال رسمی شوی!");
    }
    if (a4528 === "joined") {
      await a4538("قبلاً تأیید شده ✅");
      {
        const __jb2 = await TGB(a4520, a4527);
        if (__jb2 && !a4532) {
          return a4537("🔗 <b>حساب شما متصل شد!</b>\n\n" + (await TGUI(a4520, a4521, a4533, __jb2, true, true)), TUkb(a4521));
        }
      }
      return a4537(zt(a4531, a4532), a4539);
    }
    if (a4528 === "menu") {
      await a4538("");
      return a4537(zt(a4531, a4532), a4539);
    }
    if (a4528 === "myacc" || a4528 === "mycfg" || a4528.indexOf("mcf:") === 0) {
      await a4538("");
      const __u = await TGB(a4520, a4527);
      if (!__u) {
        return a4537("🔗 حساب شما هنوز به ربات وصل نیست.\nلینک شخصی‌ای که مدیر برایتان فرستاده را در تلگرام باز کنید یا دستور <code>/start لینک-شخصی</code> را بفرستید.", TUkb(a4521));
      }
      if (a4528 === "myacc") {
        let __mt = await TGUI(a4520, a4521, a4533, __u, true, true);
        __mt = __mt.replace("👤 <b>", "🙋 <b>");
        __mt = __mt.replace("📊 حجم:", "📊 حجم اشتراک شما:");
        __mt = __mt.replace("⏳ انقضا:", "⏳ اعتبار تا:");
        __mt += "\n🔄 برای دیدن جدیدترین وضعیت، دکمه «به‌روزرسانی» را بزنید.";
        return a4537(__mt, TUkb(a4521));
      }
      let __ls = [];
      const __host = new URL(a4533).hostname;
      try { const __geo4 = await _godGeo4(a4521); __ls = Fe(__u, a4521, __host, __geo4); } catch (e) {}
      try {
        const __gd = await godNodes(a4520);
        const __nd = __gd.assign[__u.uuid] && __gd.nodes.find(function (n) { return n.id === __gd.assign[__u.uuid]; });
        if (__nd) {
          const __pub = __nd.domain || __nd.host;
          const __rx = new RegExp(__host.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi");
          __ls = __ls.map(function (l) { return l.replace(__rx, __pub); });
        }
      } catch (e) {}
      if (!__ls.length) {
        return a4537("📋 هنوز کانفیگی برای حساب شما ساخته نشده.\nلینک اشتراک را در نرم‌افزار ایمپورت کنید یا با پشتیبانی در تماس باشید.", TUkb(a4521));
      }
      __ls.sort(function (a, b) {
        const __na = a.split("#")[1] || "";
        const __nb = b.split("#")[1] || "";
        return __na.localeCompare(__nb, "en", { numeric: true });
      });
      const __PP = 5;
      const __np = Math.max(1, Math.ceil(__ls.length / __PP));
      const __pg = Math.min(__np - 1, Math.max(0, a4528.indexOf("mcf:") === 0 ? parseInt(a4528.split(":")[1]) || 0 : 0));
      const __sl = __ls.slice(__pg * __PP, __pg * __PP + __PP);
      let __t3 = "📋 <b>کانفیگ‌های شما</b>\n" + v(__ls.length) + " لینک — صفحه " + v(__pg + 1) + " از " + v(__np) + "\n\n";
      __t3 += __sl.map(function (l, ix) {
        const __nm = (l.split("#")[1] || "کانفیگ " + v(__pg * __PP + ix + 1)).slice(0, 60);
        return "▫️ <b>" + Z(__nm) + "</b>\n<code>" + Z(l) + "</code>";
      }).join("\n\n");
      try {
        const __gp = await godProfile(a4520);
        if (__gp.users[String(__u.uuid).toLowerCase()]) __t3 += "\n\n🧩 این حساب در حالت فرگمنت است — برای دریافت کانفیگ دقیق از لینک اشتراک استفاده کنید.";
      } catch (e) {}
      const __kb5 = { inline_keyboard: [] };
      const __nv = [];
      if (__pg > 0) __nv.push({ text: "▶︎ قبلی", callback_data: "mcf:" + (__pg - 1) });
      if (__pg < __np - 1) __nv.push({ text: "بعدی ◂", callback_data: "mcf:" + (__pg + 1) });
      if (__nv.length) __kb5.inline_keyboard.push(__nv);
      __kb5.inline_keyboard = __kb5.inline_keyboard.concat(TUkb(a4521).inline_keyboard);
      return a4537(__t3, __kb5);
    }
    if (a4528 === "status") {
      if (!a4532) {
        return a4538("⛔ فقط برای مدیر پنل");
      }
      await a4538("در حال محاسبه…");
      let a5051 = await I(a4520, true);
      let a5052 = await Mt(a4520);
      let a5053 = 0;
      Object.keys(a5052.p || {}).forEach(function (a5056) {
        a5053 += a5052.p[a5056];
      });
      try {
        const aNL1 = await nodesPullLive(a4520);
        Object.keys(aNL1).forEach(function (aNId) {
          const aLV1 = (aNL1[aNId] || {}).live || {};
          Object.keys(aLV1).forEach(function (aNu) { a5053 += (aLV1[aNu].conns || 0); });
        });
      } catch (aNE1) {}
      let a5054 = 0;
      let a5055 = 0;
      a5051.users.forEach(function (a5057) {
        if (a5057.enabled === false || a5057.expiry && Date.now() >= a5057.expiry) {
          a5055++;
        } else {
          a5054++;
        }
      });
      return a4535("📊 <b>وضعیت پنل GOD</b>\n👥 کاربران: " + v(a5051.users.length) + " نفر (فعال: " + v(a5054) + " — منقضی/خاموش: " + v(a5055) + ")\n🟢 متصل الان: " + v(a5053) + " نفر" + "\n☁️ موتور: Cloudflare Workers", a4539);
    }
    if (a4528 === "myid") {
      return a4534("answerCallbackQuery", {
        callback_query_id: a4526.id,
        text: "شناسه شما: " + a4527,
        show_alert: true
      });
    }
    if (a4528 === "support") {
      await a4538("");
      return a4537("🆘 <b>پشتیبانی ربات GOD</b>\n\nبرای گزارش مشکل یا هر سوالی، فقط از طریق آیدی زیر با ما در ارتباط باش:\n\n👤 <code>@" + Xt + "</code>\n\n⏰ معمولاً خیلی سریع پاسخ می‌دهیم.", {
        inline_keyboard: [[{
          text: "✉️ پیام به پشتیبانی",
          url: "https://t.me/" + Xt
        }], [{
          text: "🏠 منوی اصلی",
          callback_data: "menu"
        }]]
      });
    }
    if (a4528 === "builders") {
      await a4538("");
      let msg = "👑 <b>سازنده پنل GOD</b>\n\nساخته شده توسط گاد\n💬 ارتباط مستقیم: @" + Xt;
      return a4537(msg, {
        inline_keyboard: [[{
          text: "✉️ ارتباط با سازنده",
          url: "https://t.me/" + Xt
        }], [{
          text: "🏠 منوی اصلی",
          callback_data: "menu"
        }]]
      });
    }
    if (a4528 === "guide") {
      await a4538("");
      return a4537("\uD83D\uDCD6 <b>\u0631\u0627\u0647\u0646\u0645\u0627\u06CC \u0633\u0631\u06CC\u0639 \u0627\u062A\u0635\u0627\u0644</b>\n\n1\uFE0F\u20E3 \u06CC\u06A9\u06CC \u0627\u0632 \u0628\u0631\u0646\u0627\u0645\u0647\u200C\u0647\u0627 \u0631\u0627 \u0646\u0635\u0628 \u06A9\u0646:\n\uD83E\uDD16 \u0627\u0646\u062F\u0631\u0648\u06CC\u062F: V2Box / Hiddify / v2rayNG\n\uD83C\uDF4E \u0622\u06CC\u0641\u0648\u0646: V2Box / Streisand\n\uD83D\uDCBB \u0648\u06CC\u0646\u062F\u0648\u0632: V2rayN / Hiddify\n\n2\uFE0F\u20E3 \u0644\u06CC\u0646\u06A9 \u0627\u0634\u062A\u0631\u0627\u06A9 \u0631\u0627 \u0627\u0632 \xAB\uD83D\uDCCB \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0645\u0646\xBB \u06A9\u067E\u06CC \u06A9\u0646\n3\uFE0F\u20E3 \u062F\u0631 \u0628\u0631\u0646\u0627\u0645\u0647: + \u2192 \xABImport from clipboard\xBB\n4\uFE0F\u20E3 \u06A9\u0627\u0646\u0641\u06CC\u06AF \u0631\u0627 \u0627\u0646\u062A\u062E\u0627\u0628 \u06A9\u0646 \u0648 \u0648\u0635\u0644 \u0634\u0648 \uD83D\uDE80", {
        inline_keyboard: [[{
          text: "🏠 منوی اصلی",
          callback_data: "menu"
        }]]
      });
    }
    if (!a4532) {
      return a4538("⛔ فقط مدیر پنل");
    }
    if (a4528 === "mkusr") {
      TGW.delete(TGK(a4527));
      TGW.set(TGK(a4527), { k: "mk", st: 1, d: {} });
      await a4538("");
      return a4535("➕ <b>ساخت کاربر جدید</b>\n\n¹️⃣ نام کاربری؟\n(۳ تا ۳۲ حرف انگلیسی، عدد یا . _ -)");
    }
    if (a4528.indexOf("nsel:") === 0) {
      const __w2 = TGW.get(TGK(a4527));
      if (!__w2 || __w2.k !== "mk" || __w2.st !== 4) return a4538("");
      TGW.delete(TGK(a4527));
      await a4538("در حال ساخت…");
      return TGWFIN(a4520, a4521, a4533, __w2.d, a4528.slice(5), a4535);
    }
    if (a4528.indexOf("ulist:") === 0) {
      await a4538("");
      const __pg = Math.max(0, parseInt(a4528.split(":")[1]) || 0);
      const __us2 = (await I(a4520, true)).users || [];
      const __PP = 6;
      const __np = Math.max(1, Math.ceil(__us2.length / __PP));
      const __sl = __us2.slice(__pg * __PP, __pg * __PP + __PP);
      let __t4 = "👥 <b>کاربران</b> (" + v(__us2.length) + " نفر — صفحه " + v(__pg + 1) + "/" + v(__np) + ")\n\nبرای مدیریت روی نام بزنید:";
      const __kb4 = { inline_keyboard: __sl.map(function (x) { return [{ text: (x.enabled === false ? "🔴 " : "🟢 ") + x.name, callback_data: "uv:" + x.uuid + ":" + __pg }]; }) };
      if (!__sl.length) __t4 += "\nکاربری نیست.";
      const __nav = [];
      if (__pg > 0) __nav.push({ text: "▶︎ قبلی", callback_data: "ulist:" + (__pg - 1) });
      if (__pg < __np - 1) __nav.push({ text: "بعدی ◂︎", callback_data: "ulist:" + (__pg + 1) });
      if (__nav.length) __kb4.inline_keyboard.push(__nav);
      __kb4.inline_keyboard.push([{ text: "🏠 منوی اصلی", callback_data: "menu" }]);
      return a4537(__t4, __kb4);
    }
    if (a4528.indexOf("uv:") === 0) {
      await a4538("");
      const __p3 = a4528.split(":");
      const __r3 = await TGU2(a4520, __p3[1]);
      if (!__r3) return a4537("⛔ کاربر پیدا نشد.", { inline_keyboard: [[{ text: "← کاربران", callback_data: "ulist:0" }]] });
      return a4537(await TGUI(a4520, a4521, a4533, __r3.u, false), TUV(__r3.u, parseInt(__p3[2]) || 0));
    }
    if (a4528.indexOf("uexp:") === 0) {
      await a4538("");
      const __r4 = await TGU2(a4520, a4528.slice(5));
      if (!__r4) return a4538("کاربر یافت نشد");
      const __b4 = __r4.u.expiry && __r4.u.expiry > Date.now() ? __r4.u.expiry : Date.now();
      __r4.u.expiry = __b4 + 30 * 86400000;
      await lt(a4520, __r4.us);
      try { nodesPush(a4520).catch(function () {}); } catch (e) {}
      return a4537(await TGUI(a4520, a4521, a4533, __r4.u, false) + "\n✅ ۳۰ روز تمدید شد.", TUV(__r4.u, 0));
    }
    if (a4528.indexOf("uqt:") === 0) {
      await a4538("");
      const __r5 = await TGU2(a4520, a4528.slice(4));
      if (!__r5) return a4538("کاربر یافت نشد");
      __r5.u.quota = Math.min(1000000000000000, (__r5.u.quota || 0) + 10 * 1073741824);
      await lt(a4520, __r5.us);
      try { nodesPush(a4520).catch(function () {}); } catch (e) {}
      return a4537(await TGUI(a4520, a4521, a4533, __r5.u, false) + "\n✅ ۱۰ گیگابایت اضافه شد.", TUV(__r5.u, 0));
    }
    if (a4528.indexOf("uexpw:") === 0) {
      TGW.set(TGK(a4527), { k: "exp", u: a4528.slice(6) });
      await a4538("");
      return a4535("⏱ چند روز تمدید شود؟ (عدد بفرست)");
    }
    if (a4528.indexOf("uqtw:") === 0) {
      TGW.set(TGK(a4527), { k: "qt", u: a4528.slice(5) });
      await a4538("");
      return a4535("💾 چند گیگابایت اضافه شود؟ (عدد بفرست)");
    }
    if (a4528.indexOf("utog:") === 0) {
      await a4538("");
      const __r6 = await TGU2(a4520, a4528.slice(5));
      if (!__r6) return a4538("کاربر یافت نشد");
      __r6.u.enabled = __r6.u.enabled === false;
      await lt(a4520, __r6.us);
      try { nodesPush(a4520).catch(function () {}); } catch (e) {}
      return a4537(await TGUI(a4520, a4521, a4533, __r6.u, false) + "\n✅ تغییر وضعیت ذخیره شد.", TUV(__r6.u, 0));
    }
    if (a4528.indexOf("ufrag:") === 0) {
      const __r7 = await TGU2(a4520, a4528.slice(6));
      if (!__r7) return a4538("کاربر یافت نشد");
      const __gf = await godProfile(a4520);
      const __fid = String(__r7.u.uuid).toLowerCase();
      if (__gf.users[__fid]) {
        delete __gf.users[__fid];
        await a4538("فرگمنت خاموش شد");
      } else {
        __gf.users[__fid] = true;
        await a4538("فرگمنت روشن شد");
      }
      await kvSet(a4520, _k(239), { cfg: __gf.cfg, users: __gf.users });
      return a4537((await TGUI(a4520, a4521, a4533, __r7.u, false)) + "\n🧩 فرگمنت این کاربر: " + (__gf.users[__fid] ? "🟢 روشن" : "🔴 خاموش"), TUV(__r7.u, 0));
    }
    if (a4528.indexOf("ulnk:") === 0) {
      await a4538("");
      const __r8 = await TGU2(a4520, a4528.slice(5));
      if (!__r8) return a4538("کاربر یافت نشد");
      return a4537(await TGUI(a4520, a4521, a4533, __r8.u, true), TUV(__r8.u, 0));
    }
    if (a4528.indexOf("udel:") === 0) {
      await a4538("");
      const __id5 = a4528.slice(5);
      return a4537("⚠️ کاربر <b>" + Z((await TGU2(a4520, __id5) || {}).u ? (await TGU2(a4520, __id5)).u.name : "?") + "</b> و همه داده‌هاش حذف شود؟", { inline_keyboard: [[{ text: "🗑 حذف قطعی", callback_data: "udelok:" + __id5 }], [{ text: "لغو", callback_data: "uv:" + __id5 + ":0" }]] });
    }
    if (a4528.indexOf("udelok:") === 0) {
      const __id6 = a4528.slice(7);
      const __r9 = await TGU2(a4520, __id6);
      if (!__r9) return a4538("کاربر یافت نشد");
      const __nm5 = __r9.u.name;
      __r9.us.users.splice(__r9.us.users.indexOf(__r9.u), 1);
      await lt(a4520, __r9.us);
      try { await a4520.KV.delete("usage_" + __r9.u.uuid); } catch (e) {}
      try {
        const __gd5 = await godNodes(a4520);
        if (__gd5.assign[__r9.u.uuid]) {
          delete __gd5.assign[__r9.u.uuid];
          await kvSet(a4520, "god_nodes", __gd5);
        }
      } catch (e) {}
      try { nodesPush(a4520).catch(function () {}); } catch (e) {}
      await a4538("حذف شد");
      return a4535("✅ کاربر «" + Z(__nm5) + "» کاملاً حذف شد.", { inline_keyboard: [[{ text: "👥 کاربران", callback_data: "ulist:0" }]] });
    }
    if (a4528 === "bnodes") {
      await a4538("");
      const __gd6 = await godNodes(a4520);
      let __t6 = "🌐 <b>نودها</b> (" + v(__gd6.nodes.length) + ")\n\n";
      __gd6.nodes.forEach(function (n) {
        const __uc = Object.keys(__gd6.assign).filter(function (k) { return __gd6.assign[k] === n.id; }).length;
        __t6 += "• <b>" + Z(n.name) + "</b> — " + v(__uc) + " کاربر\n  " + Z(n.host) + (n.domain ? "\n  ★ دامنه عمومی: " + n.domain : "") + "\n";
      });
      if (!__gd6.nodes.length) __t6 += "نودی ثبت نشده — از پنل وب اضافه کنید.";
      const __kb6 = { inline_keyboard: __gd6.nodes.map(function (n) { return [{ text: "➡️ منتقل همه به «" + n.name + "»", callback_data: "nmov:" + n.id }]; }) };
      __kb6.inline_keyboard.push([{ text: "🔄 همگام‌سازی", callback_data: "nsync" }, { text: "📡 پینگ همه", callback_data: "nping" }]);
      __kb6.inline_keyboard.push([{ text: "🏠 منوی اصلی", callback_data: "menu" }]);
      return a4537(__t6, __kb6);
    }
    if (a4528 === "nsync") {
      await a4538("در حال همگام‌سازی…");
      const __pa = await nodesPush(a4520);
      const __pb = await nodesPull(a4520);
      return a4537("🔄 همگام‌سازی انجام شد\n⏩ push: " + v(Object.keys(__pa).length) + " نود\n🧪 pull: " + v(Object.keys(__pb).length) + " نود", { inline_keyboard: [[{ text: "← نودها", callback_data: "bnodes" }]] });
    }
    if (a4528 === "nping") {
      await a4538("پینگ همه نودها…");
      const __gd7 = await godNodes(a4520);
      const __out = {};
      await Promise.all(__gd7.nodes.map(async function (n) {
        const __pr = await nodeCall(n, "/_my/api/node/ping", "GET");
        __out[n.name] = __pr.ok;
      }));
      let __t7 = "📡 <b>نتیجه پینگ</b>\n\n";
      Object.keys(__out).forEach(function (k) { __t7 += (__out[k] ? "🟢" : "🔴") + " " + Z(k) + "\n"; });
      if (!__gd7.nodes.length) __t7 += "نودی نیست.";
      return a4537(__t7, { inline_keyboard: [[{ text: "← نودها", callback_data: "bnodes" }]] });
    }
    if (a4528.indexOf("nmov:") === 0) {
      await a4538("");
      const __nid2 = a4528.slice(5);
      const __gd8 = await godNodes(a4520);
      const __nd8 = __gd8.nodes.find(function (n) { return n.id === __nid2; });
      if (!__nd8) return a4538("نود یافت نشد");
      return a4537("⚠️ همه کاربران به «" + Z(__nd8.name) + "» منتقل شوند؟", { inline_keyboard: [[{ text: "✅ بله، منتقل کن", callback_data: "nmovok:" + __nid2 }], [{ text: "لغو", callback_data: "bnodes" }]] });
    }
    if (a4528.indexOf("nmovok:") === 0) {
      await a4538("منتقل می‌کنم…");
      const __nid3 = a4528.slice(7);
      const __gd9 = await godNodes(a4520);
      if (!__gd9.nodes.some(function (n) { return n.id === __nid3; })) return a4538("نود یافت نشد");
      const __us5 = (await kvGet(a4520, "panel_users", { users: [] })).users || [];
      __us5.forEach(function (u) { __gd9.assign[u.uuid] = __nid3; });
      await kvSet(a4520, "god_nodes", __gd9);
      const __sr = await nodesPush(a4520);
      return a4537("✅ " + v(__us5.length) + " کاربر منتقل شد و سینک شد (" + v(Object.keys(__sr).length) + " نود)", { inline_keyboard: [[{ text: "← نودها", callback_data: "bnodes" }]] });
    }
    if (a4528 === "bfrags") {
      await a4538("");
      const __gp2 = await godProfile(a4520);
      const __fc = Object.keys(__gp2.users).filter(function (k) { return __gp2.users[k]; }).length;
      return a4537("🧩 <b>فرگمنت</b>\n\n🣪 پیش‌فرض: <code>" + Z(String(__gp2.cfg).slice(0, 120)) + "</code>\n👥 کاربران با فرگمنت روشن: " + v(__fc) + " نفر\n\n💡 برای روشن/خاموش کردن فرگمنت هر کاربر: کارت کاربر ← 🧩", { inline_keyboard: [[{ text: "👥 کاربران", callback_data: "ulist:0" }], [{ text: "🏠 منوی اصلی", callback_data: "menu" }]] });
    }
    return a4538("");
  }
  let a4543 = a4528.replace(/[\u06F0-\u06F9]/g, function (a5092) {
    return String.fromCharCode(a5092.charCodeAt(0) - 1776 + 48);
  });
  if (a4528.indexOf("/start") === 0 || a4528.indexOf("/menu") === 0) {
    const __pl = a4528.slice(6).trim();
    let __bu = null;
    if (__pl && !a4532) {
      const __us = (await I(a4520, true)).users || [];
      __bu = __us.find(function (x) { return x.subToken === __pl; }) || __us.find(function (x) { return x.uuid === __pl; });
      if (__bu) {
        try { await kvSet(a4520, "tg_bind_" + a4527, { uuid: __bu.uuid, at: Date.now() }); } catch (e) {}
      }
    }
    if (!a4542) {
      return a4535(a4540, a4541);
    }
    if (__bu && !a4532) {
      return a4535("🔗 <b>حساب شما متصل شد!</b>\n\n" + (await TGUI(a4520, a4521, a4533, __bu, true, true)), TUkb(a4521));
    }
    return a4535(zt(a4531, a4532), a4539);
  }
  if (!a4542) {
    return a4535(a4540, a4541);
  }
  if (!a4526 && TGW.has(TGK(a4527))) {
    const __w = TGW.get(TGK(a4527));
    if (__w.k === "mk") {
      if (__w.st === 1) {
        const __nm = a4543.trim();
        if (!/^[A-Za-z0-9_.-]{3,32}$/.test(__nm)) {
          return a4535("⛔ نام نامعتبر: ۳ تا ۳۲ حرف انگلیسی/عدد/._-\nدوباره بفرست:");
        }
        const __dup = (await I(a4520, true)).users.some(function (x) { return x.name === __nm; });
        if (__dup) {
          return a4535("⛔ این نام قبلاً ثبت شده — نام دیگری بفرست:");
        }
        __w.d.name = __nm;
        __w.st = 2;
        return a4535("²️⃣ حجم (گیگابایت)؟\nعدد بفرست — ۰ = نامحدود");
      }
      if (__w.st === 2) {
        const __g = parseFloat(a4543);
        if (isNaN(__g) || __g < 0 || __g > 1000000) {
          return a4535("⛔ عدد معتبر (۰ تا ۱۰۰۰۰۰۰) بفرست:");
        }
        __w.d.gb = __g;
        __w.st = 3;
        return a4535("³️⃣ مدت اعتبار (روز)؟\nعدد بفرست — ۰ = بدون انقضا");
      }
      if (__w.st === 3) {
        const __d4 = parseFloat(a4543);
        if (isNaN(__d4) || __d4 < 0 || __d4 > 3660) {
          return a4535("⛔ روز معتبر (۰ تا ۳۶۶۰) بفرست:");
        }
        __w.d.days = Math.round(__d4);
        __w.st = 4;
        const __gd = await godNodes(a4520);
        if (__gd.nodes.length) {
          const __rows = __gd.nodes.map(function (n) { return [{ text: "🌐 " + n.name, callback_data: "nsel:" + n.id }]; });
          __rows.push([{ text: "بدون نود (پنل اصلی)", callback_data: "nsel:-" }]);
          return a4535("⁴️⃣ کاربر به کدام نود وصل شود؟", { inline_keyboard: __rows });
        }
        TGW.delete(TGK(a4527));
        return TGWFIN(a4520, a4521, a4533, __w.d, "-", a4535);
      }
    }
    if (__w.k === "exp") {
      TGW.delete(TGK(a4527));
      const __d5 = Math.round(parseFloat(a4543));
      if (isNaN(__d5) || __d5 <= 0 || __d5 > 3660) return a4535("⛔ عدد روز معتبر بفرست (مثلاً ۳۰).");
      const __r = await TGU2(a4520, __w.u);
      if (!__r) return a4535("⛔ کاربر پیدا نشد.");
      const __base = __r.u.expiry && __r.u.expiry > Date.now() ? __r.u.expiry : Date.now();
      __r.u.expiry = __base + __d5 * 86400000;
      await lt(a4520, __r.us);
      try { nodesPush(a4520).catch(function () {}); } catch (e) {}
      return a4535("✅ «" + Z(__r.u.name) + "» تمدید شد — انقضای جدید: " + Ea(__r.u.expiry), { inline_keyboard: [[{ text: "← کارت کاربر", callback_data: "uv:" + __r.u.uuid + ":0" }]] });
    }
    if (__w.k === "qt") {
      TGW.delete(TGK(a4527));
      const __g5 = parseFloat(a4543);
      if (isNaN(__g5) || __g5 <= 0 || __g5 > 1000000) return a4535("⛔ عدد گیگابایت معتبر بفرست.");
      const __r2 = await TGU2(a4520, __w.u);
      if (!__r2) return a4535("⛔ کاربر پیدا نشد.");
      __r2.u.quota = Math.min(1000000000000000, (__r2.u.quota || 0) + Math.round(__g5 * 1073741824));
      await lt(a4520, __r2.us);
      try { nodesPush(a4520).catch(function () {}); } catch (e) {}
      return a4535("✅ «" + Z(__r2.u.name) + "» شارژ شد — حجم کل: " + Aa(__r2.u.quota), { inline_keyboard: [[{ text: "← کارت کاربر", callback_data: "uv:" + __r2.u.uuid + ":0" }]] });
    }
  }
  if (a4528.indexOf("/gate") === 0) {
    if (!a4532) {
      return a4535("⛔ این دستور فقط برای مدیر پنل است.");
    }
    let a5102 = await Ua(a4524, a4527);
    let a5103 = 0;
    let a5104 = "";
    a5102.forEach(function (a5105) {
      if (a5105.ok) {
        a5103++;
        a5104 += "✅ @" + a5105.u + " — بررسی فعال" + (a5105.member ? " — عضویت تو هم تأیید شد" : " — ⚠️ تو عضو این کانال نیستی!") + _k(122);
      } else if (a5105.nc) {
        a5104 += "❌ @" + a5105.u + " — ربات به کانال اضافه نشده (گیت همه را بلاک می‌کند)\n";
      } else {
        a5104 += "⚠️ @" + a5105.u + " — خطای بررسی: " + Z(String(a5105.err || "").slice(0, 60)) + _k(122);
      }
    });
    if (a5103 < O.length) {
      a5104 = "🔗 کانال‌های آماده: " + v(a5103) + " از " + v(O.length) + "\n\n" + a5104 + _k(122) + Ha(a4521.tgBotUser || "GOD_bot");
    } else {
      a5104 = "🎉 همه‌ی کانال‌ها متصل‌اند (" + v(a5103) + _k(140) + v(O.length) + ") — گیت فعال و سالم است\n\n" + a5104;
    }
    return a4535(a5104, a4539);
  }
  if (a4528.indexOf("/status") === 0) {
    if (!a4532) {
      return a4535("⛔ این دستور فقط برای مدیر پنل است.");
    }
    let a5107 = await I(a4520, true);
    let a5108 = await Mt(a4520);
    let a5109 = 0;
    Object.keys(a5108.p || {}).forEach(function (a5112) {
      a5109 += a5108.p[a5112];
    });
    try {
      const aNL2 = await nodesPullLive(a4520);
      Object.keys(aNL2).forEach(function (aNId) {
        const aLV2 = (aNL2[aNId] || {}).live || {};
        Object.keys(aLV2).forEach(function (aNu) { a5109 += (aLV2[aNu].conns || 0); });
      });
    } catch (aNE2) {}
    let a5110 = 0;
    let a5111 = 0;
    a5107.users.forEach(function (a5113) {
      if (a5113.enabled === false || a5113.expiry && Date.now() >= a5113.expiry) {
        a5111++;
      } else {
        a5110++;
      }
    });
    return a4535("📊 <b>وضعیت پنل GOD</b>\n👥 کاربران: " + v(a5107.users.length) + " نفر (فعال: " + v(a5110) + " — منقضی/خاموش: " + v(a5111) + ")\n🟢 متصل الان: " + v(a5109) + " نفر" + "\n☁️ موتور: Cloudflare Workers", a4539);
  }
  if (a4528.indexOf("/config") === 0) {
    if (!a4532) {
      return a4535("⛔ این دستور فقط برای مدیر پنل است.");
    }
    let a5114 = a4528.split(/\s+/)[1] || "";
    let a5115 = (await I(a4520, true)).users.find(function (a5116) {
      return a5116.name === a5114;
    });
    if (a5115) {
      return a4535("📡 لینک اشتراک <b>" + Z(a5115.name) + "</b>:\n<code>" + a4533 + "/sub?token=" + a5115.subToken + "</code>", {
        inline_keyboard: [[{
          text: "📄 صفحه‌ی اشتراک",
          url: a4533 + "/sub?token=" + a5115.subToken + "&web=1"
        }]]
      });
    } else {
      return a4535("کاربری با نام <b>" + Z(a5114) + "</b> پیدا نشد.\nمثال درست: <code>/config tst</code>");
    }
  }
  if (a4528.indexOf("/announce") === 0) {
    if (!a4532) {
      return a4535("⛔ این دستور فقط برای مدیر پنل است.");
    }
    let a5140 = a4528.replace("/announce", "").trim();
    let a5141 = await getGodState(a4520);
    if (a5140 && a5140 !== "off") {
      a5141.announce = {
        on: true,
        text: a5140.slice(0, 300),
        at: Date.now()
      };
      await saveGodState(a4520, a5141);
      return a4535("📣 اعلان ثبت شد و بالای پنل و صفحه اشتراک نمایش داده می‌شود:\n" + Z(a5140));
    } else {
      a5141.announce = {
        on: false,
        text: "",
        at: 0
      };
      await saveGodState(a4520, a5141);
      return a4535("📣 اعلان خاموش شد.");
    }
  }
  if (a4528.indexOf("/maint") === 0) {
    if (!a4532) {
      return a4535("⛔ این دستور فقط برای مدیر پنل است.");
    }
    let a5142 = a4528.replace("/maint", "").trim();
    let a5143 = await getGodState(a4520);
    if (a5142 && a5142 !== "off") {
      a5143.maint = {
        on: true,
        text: a5142.slice(0, 300),
        at: Date.now()
      };
      await saveGodState(a4520, a5143);
      return a4535("🛠 حالت تعمیر روشن شد. برای خاموش کردن: <code>/maint off</code>");
    } else {
      a5143.maint = {
        on: false,
        text: "",
        at: 0
      };
      await saveGodState(a4520, a5143);
      return a4535("🛠 حالت تعمیر خاموش شد — پنل عادی است.");
    }
  }
  if (a4528.indexOf("/backup") === 0) {
    if (!a4532) {
      return a4535("⛔ این دستور فقط برای مدیر پنل است.");
    }
    await a4535("📦 در حال ساخت بکاپ کامل پنل…");
    try {
      let a5145 = await godBackupAll(a4520);
      let a5146 = new FormData();
      a5146.append("chat_id", String(a4527));
      a5146.append("document", new Blob([a5145], {
        type: _k(99)
      }), "god-backup-" + new Date().toISOString().slice(0, 10) + ".json");
      let a5147 = await fetch(_k(139) + a4524 + "/sendDocument", {
        method: _k(53),
        body: a5146
      });
      if (a5147.ok) {
        return a4535("✅ بکاپ کامل ارسال شد (" + v(a5145.length) + " بایت).\nبرای بازگرداندن، فایل را از «ابزارها → بکاپ و بازیابی کامل» آپلود کن.");
      }
      return a4535("❌ ارسال فایل به تلگرام ناموفق بود.");
    } catch (a5148) {
      return a4535("❌ خطا در ساخت بکاپ: " + Z(a5148 && a5148.message || a5148));
    }
  }
  if (a4528.indexOf("/help") === 0) {
    let a5117 = "📖 <b>راهنمای ربات GOD</b>\n\n";
    a5117 += "/start — شروع و منوی اصلی\n/menu — منوی اصلی\n\n";
    if (a4532) {
      a5117 += "\n<b>دستورهای مدیر:</b>\n/status — وضعیت پنل (کاربران، متصلین، نسخه)\n/config &lt;نام&gt; — لینک اشتراک یک کاربر\n/gate — وضعیت اتصال ربات به کانال رسمی\n/announce &lt;متن&gt; — ثبت اعلان (بدون متن یا off = خاموش)\n/maint &lt;متن&gt; — حالت تعمیر (off = خاموش)\n/backup — بکاپ کامل به همین چت\n";
    }
    a5117 += "\n🆘 پشتیبانی: @" + Xt;
    return a4535(a5117, a4539);
  }
  return a4535("🤔 پیامت را متوجه نشدم — از منوی زیر استفاده کن:", a4539);
}
var Wt = null;
function Fa() {
  Wt ||= crypto.subtle.digest(_k(232), ft.encode(Ie)).then(function (a5125) {
    return _k(211) + _t(new Uint8Array(a5125)).slice(0, 32) + _k(211);
  });
  return Wt;
}
async function or(a5126) {
  let a5128 = await Fa();
  let a5129 = "no-cache, must-revalidate";
  let a5130 = a5126.headers.get(_k(234));
  if (a5130 && a5130 === a5128) {
    return new Response(null, {
      status: 304,
      headers: {
        etag: a5128,
        [_k(235)]: a5129
      }
    });
  } else {
    return new Response(Ie, {
      headers: {
        [_k(54)]: _k(236),
        [_k(235)]: a5129,
        etag: a5128,
        "x-frame-options": "DENY",
        "referrer-policy": "no-referrer"
      }
    });
  }
}
var $a = async (a5134, a5135, a5136) => {
  await sr();
  Dr(a5135);
  Hr();
  Be(a5135, a5136);
  let a5138;
  try {
    a5138 = new URL(a5134.url);
  } catch {
    return new Response("bad request", {
      status: 400
    });
  }
  try {
    if (a5138.pathname === "/health") {
      if (a5138.searchParams.get("dbg") === "do") {
        let a5221 = Date.now();
        let a5222 = false;
        let a5223 = "";
        let a5224 = null;
        let a5225 = null;
        try {
          let a5226 = ht(a5135);
          a5222 = !!a5226;
          if (a5226) {
            a5224 = await (await a5226.fetch(_k(117))).json();
            a5225 = await (await a5226.fetch("https://do/acquire?uuid=__dbg__&max=2")).json();
            if (a5225 && a5225.token) {
              await a5226.fetch(_k(116) + encodeURIComponent(a5225.token));
            }
          }
        } catch (a5227) {
          a5223 = String(a5227 && a5227.message || a5227);
        }
        return g({
          ok: true,
          dbg: "do",
          stubOk: a5222,
          err: a5223,
          snap: a5224,
          acq: a5225,
          ms: Date.now() - a5221
        });
      }
      if (a5138.searchParams.get("dbg") === "doreset") {
        let a5228 = "";
        try {
          let a5230 = ht(a5135);
          if (a5230) {
            await a5230.fetch("https://do/reset");
          }
        } catch (a5233) {
          a5228 = String(a5233 && a5233.message || a5233);
        }
        const a5229 = {
          ok: !a5228,
          reset: !a5228,
          err: a5228
        };
        return g(a5229);
      }
      return g({
        ok: true,
        app: It,
        version: N,
        time: Date.now(),
        colo: a5134.cf && a5134.cf.colo || ""
      });
    }
    if ((a5134.headers.get("upgrade") || "").toLowerCase() === "websocket") {
      return De(a5134, a5135, a5136);
    }
    if (a5138.pathname.indexOf("/tgbot/") === 0) {
      return await qa(a5134, a5138, a5135);
    }
    let a5219 = await ce(a5135);
    let a5220 = await I(a5135);
    if (a5138.pathname === "/sub" || a5138.pathname.indexOf(_k(220)) === 0) {
      return await $e(a5134, a5138, a5135, a5219, a5220);
    } else if (a5138.pathname.indexOf("/api/") === 0) {
      return await Qe(a5134, a5138, a5135, a5219, a5220, a5136);
    } else if (a5138.pathname === _k(140) || a5138.pathname === "/panel" || a5138.pathname === "/index.html") {
      return or(a5134);
    } else if (a5138.pathname === "/favicon.ico") {
      return new Response(null, {
        status: 204
      });
    } else {
      return new Response("Not Found", {
        status: 404
      });
    }
  } catch (a5234) {
    console.log("[god] fatal " + (a5234 && a5234.message || a5234));
    return g({
      error: "internal error"
    }, 500);
  }
};
function sr() {
  return Promise.resolve();
}
sr().catch(function () {});
const a2 = {
  fetch: $a
};
var sn = a2;
// ==================== لایه امکانات اختصاصی GOD ====================
// ابزارهای کمکی پاسخ JSON و ذخیره‌سازی امن در KV
const JSON_HEADERS = {
  [_k(54)]: 'application/json; charset=utf-8'
};
function jout(obj, status) {
  return new Response(JSON.stringify(obj), {
    status: status || 200,
    headers: JSON_HEADERS
  });
}
async function readBody(req) {
  try {
    return await req.json();
  } catch (e) {
    return {};
  }
}
async function kvGet(env, key, dflt) {
  if (!env || !env.KV) return dflt;
  try {
    const v = await env.KV.get(key);
    if (v == null) return dflt;
    return JSON.parse(v);
  } catch (e) {
    return dflt;
  }
}
async function kvSet(env, key, val) {
  if (!env || !env.KV) return false;
  try {
    await env.KV.put(key, JSON.stringify(val));
    return true;
  } catch (e) {
    return false;
  }
}
function randToken(n) {
  const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
  let s = '';
  const rb = new Uint8Array(n || 24);
  crypto.getRandomValues(rb);
  for (let i = 0; i < rb.length; i++) s += chars[rb[i] % chars.length];
  return s;
}
// بررسی نشست ادمین از طریق کوکی پنل اصلی
async function isAdmin(req, env, ctx, originalFetch) {
  try {
    const sub = new Request(new URL('/api/session', req.url), {
      method: 'GET',
      headers: req.headers
    });
    const r = await originalFetch.call(null, sub, env, ctx);
    const j = await r.json();
    return !!(j && j.authed);
  } catch (e) {
    return false;
  }
}
const DEFAULT_GOD_STATE = {
  maint: {
    on: false,
    text: '',
    at: 0
  },
  announce: {
    on: false,
    text: '',
    at: 0
  },
  kill: {
    on: false,
    savedEnabled: {},
    at: 0
  },
  aiRate: {}
};
// خواندن و ذخیره وضعیت اختصاصی پنل (اعلان و حالت تعمیر)
/* تبدیل امن رشته UTF-8 به Base64 (برای هدر Profile-Title) */
function guB64(str) {
  const b = ft.encode(String(str));
  let out = "";
  for (let i = 0; i < b.length; i++) out += String.fromCharCode(b[i]);
  return btoa(out);
}
/* شروع تاریخ انقضا از اولین اتصال: اولین اتصال/ترافیک واقعی، holdMs را به expiry تبدیل می‌کند */
async function holdActivate(env, uuid) {
  const us = await I(env, true);
  const u = us.users.find(x => x.uuid === uuid);
  if (!u || !(u.holdMs > 0)) return false;
  u.expiry = Date.now() + u.holdMs;
  u.holdMs = 0;
  u.holdBase = 0;
  try { await lt(env, us); } catch (e) { return false; }
  return true;
}
/* بکاپ ۱۰۰٪ پنل: همه کلیدهای KV به‌همراه مصرف زنده همه کاربران (حتی کاربران نود) */
async function godBackupAll(env) {
  const keys = ["panel_users", "panel_settings", "panel_user", "god_nodes", "god_node_stats", "god_day", _k(239), "god_state"];
  const dump = { app: It, version: N, kind: "god-full-backup", at: Date.now(), kv: {}, kv_keys: keys.slice() };
  for (const k of keys) {
    dump.kv[k] = await kvGet(env, k, null);
  }
  dump.kv.usages = {};
  try {
    if (env.KV) {
      let cursor;
      do {
        const page = await env.KV.list({ prefix: _k(59), cursor: cursor });
        const rows = await Promise.all((page.keys || []).map(async k => [k.name, await kvGet(env, k.name, null)]));
        rows.forEach(r2 => {
          dump.kv_keys.push(r2[0]);
          dump.kv.usages[r2[0]] = r2[1];
        });
        cursor = page.list_complete ? undefined : page.cursor;
      } while (cursor);
    }
  } catch (e) {}
  try {
    if (env.D1) {
      const r7 = await env.D1.prepare('SELECT uuid, up, down, f FROM usage').all();
      ((r7 && r7.results) || []).forEach(function (r8) {
        const k7 = _k(59) + r8.uuid;
        dump.kv_keys.push(k7);
        dump.kv.usages[k7] = { up: r8.up || 0, down: r8.down || 0, f: r8.f || 0 };
      });
    }
  } catch (e) {}
  return JSON.stringify(dump);
}

async function getGodState(env) {
  const s = await kvGet(env, 'god_state', null);
  if (!s) return JSON.parse(JSON.stringify(DEFAULT_GOD_STATE));
  return Object.assign({}, JSON.parse(JSON.stringify(DEFAULT_GOD_STATE)), s);
}
async function saveGodState(env, s) {
  s._updatedAt = Date.now();
  await kvSet(env, 'god_state', s);
}
// محاسبه خلاصه آمار کاربران برای صفحه وضعیت و ناظر
function statusPageHTML(state) {
  const maintOn = state.maint && state.maint.on;
  const status = maintOn ? 'under-maintenance' : 'operational';
  const color = maintOn ? '#ef4444' : '#22c55e';
  const title = maintOn ? '🛠 در حال تعمیر' : '🟢 سرویس برقرار است';
  const msg = maintOn ? state.maint.text || 'در حال تعمیر و به‌روزرسانی. لطفاً چند دقیقه بعد دوباره تلاش کنید.' : 'همه‌ی سرویس‌ها به‌درستی کار می‌کنند.';
  return `<!doctype html>
<html lang="fa" dir="rtl"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>وضعیت سرویس — GOD PANEL</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/rastikerdar/vazirmatn@v33.003/Vazirmatn-font-face.css">
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{min-height:100vh;display:flex;align-items:center;justify-content:center;
  background:radial-gradient(circle at 30% 20%, #1a0a2a, #050018);
  font-family:'Vazirmatn',system-ui,sans-serif;color:#efe6ff;padding:20px}
.card{max-width:480px;width:100%;text-align:center;
  background:rgba(28,12,55,.72);border:1px solid rgba(168,85,247,.3);
  border-radius:24px;padding:36px 24px;backdrop-filter:blur(20px);
  box-shadow:0 18px 60px rgba(0,0,0,.6),0 0 0 1px rgba(168,85,247,.15)}
.logo{font-size:48px;margin-bottom:8px}
.title{font-size:22px;font-weight:800;background:linear-gradient(135deg,#fbbf24,#a855f7);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;margin-bottom:4px}
.sub{font-size:12px;color:#a896c8;letter-spacing:3px;margin-bottom:24px}
.dot{display:inline-block;width:14px;height:14px;border-radius:50%;background:${color};box-shadow:0 0 14px ${color};margin-left:6px;vertical-align:middle}
.status{font-size:18px;font-weight:700;margin-bottom:12px}
.msg{font-size:13.5px;color:#c4b8e0;line-height:1.7;margin-bottom:24px}
.footer{font-size:11px;color:#7a6890;margin-top:18px;border-top:1px solid rgba(168,85,247,.15);padding-top:14px}
.btn{display:inline-block;background:linear-gradient(135deg,#7c3aed,#a855f7);color:#fff;text-decoration:none;padding:10px 22px;border-radius:12px;font-size:13px;margin-top:8px}
</style></head>
<body>
<div class="card">
  <div class="logo"></div>
  <div class="title">GOD</div>
  <div class="sub">W O L F &nbsp; E M P I R E</div>
  <div class="status"><span class="dot"></span>${title}</div>
  <div class="msg">${msg}</div>
  <a class="btn" href="https://t.me/godp_panel">عضویت در کانال رسمی</a>
  <div class="footer">ساخته‌شده با قدرت توسط گاد <br>Powered by GOD PANEL</div>
</div>
<script>setTimeout(function(){location.reload();},30000);</script>
</body></html>`;
}
const PROFILE_DEF = _k(238);
async function godProfile(env) {
  const d = await kvGet(env, _k(239), null);
  return {
    cfg: d && typeof d.cfg === _k(30) && d.cfg ? d.cfg : PROFILE_DEF,
    users: d && d.users && typeof d.users === _k(104) ? d.users : {}
  };
}
function profileXf(g) {
  if (!g || !Object.keys(g.users).length) return null;
  let enc;
  try {
    enc = encodeURIComponent(JSON.stringify(JSON.parse(g.cfg)));
  } catch (_7n) {
    return null;
  }
  const rx = new RegExp(_k(240), _k(47));
  return function (_7o) {
    return _7o.replace(rx, function (_7p, _7q, _7r, _7s) {
      if (!g.users[_7r.toLowerCase()] || new RegExp(_k(241), "").test(_7q)) return _7p;
      return _7q + (_7q.indexOf(_k(88)) === -1 ? _k(88) : _k(89)) + _k(242) + enc + (_7s || '');
    });
  };
}
// ==================== مدیریت مولتی‌نود (توزیع کاربران روی چند ورکر) ====================
async function godNodes(env) {
  const d = await kvGet(env, 'god_nodes', null);
  return d && Array.isArray(d.nodes) ? {
    nodes: d.nodes,
    assign: d.assign || {}
  } : {
    nodes: [],
    assign: {}
  };
}
function nodeHostClean(h) {
  return String(h || '').trim().replace(/^https?:\/\//i, '').replace(/[\/?#].*$/, '').toLowerCase();
}
function secEq(a, b) {
  a = String(a || '');
  b = String(b || '');
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
async function nodeCall(node, path, method, body, tmo) {
  const ctl = new AbortController();
  const tm = setTimeout(function () {
    ctl.abort();
  }, tmo || 8000);
  try {
    const r = await fetch('https://' + node.host + path, {
      method: method,
      headers: {
        'authorization': _k(75) + node.secret,
        [_k(54)]: _k(99)
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: ctl.signal
    });
    const j = await r.json().catch(function () {
      return {};
    });
    return {
      ok: r.ok && j.ok !== false,
      status: r.status,
      j: j
    };
  } catch (e) {
    return {
      ok: false,
      status: 0,
      j: {
        error: String(e && e.message || e)
      }
    };
  } finally {
    clearTimeout(tm);
  }
}
function nodeErr(r) {
  return r.j && r.j.error || (r.status === 401 ? 'رمز نود اشتباه است' : r.status ? _k(141) + r.status : 'عدم اتصال');
}
// ارسال فهرست کاربران به نودهای متصل
var _godD1 = null;
var _godD1kv = null;
var _godD1ready = false;
var _godD1broken = false;
var _godD1brokenAt = 0;
var _godD1bootP = null;
var _godD1pend = {};
var _godD1cache = {};
var _godD1cacheAt = {};
var _godD1flushed = {};
var _godD1lastFlush = 0;
var _godD1flushing = null;
var _kvHotLast = {};
var _kvHotPend = {};
/* fix-13: شمارنده سهمیه روزانه D1 — ردیف‌های خواندن/نوشتن امروز (با ماندگاری در جدول state و تاریخچه ۷ روزه) */
var _godD1q = { d: '', rowsRead: 0, rowsWritten: 0, saved: 0, hist: [] };
function _godD1QTick() {
  const t = new Date().toISOString().slice(0, 10);
  if (_godD1q.d !== t) {
    if (_godD1q.d) {
      _godD1q.hist.push({ d: _godD1q.d, rowsRead: _godD1q.rowsRead, rowsWritten: _godD1q.rowsWritten });
      _godD1q.hist = _godD1q.hist.slice(-7);
    }
    _godD1q.d = t;
    _godD1q.rowsRead = 0;
    _godD1q.rowsWritten = 0;
  }
}
function _godD1QReset() {
  const n = new Date();
  return Date.UTC(n.getUTCFullYear(), n.getUTCMonth(), n.getUTCDate() + 1) - n.getTime();
}
/* fix-11: ترکیب KV + D1 — کلیدهای پرتعداد (usage_* و god_day و panel_stats) وقتی D1 متصل باشد در دیتابیس با افزایش اتمی
   نوشته می‌شوند (flush هر ۶۰ ثانیه یا ۴۰ مورد) و خواندن‌ها با کش کوتاه از D1 پاس می‌شوند؛ در نتیجه سهمیه روزانه KV
   برای مترینگ مصرف نمی‌شود. بدون D1 همان محافظ سهمیه fix-10 روی KV فعال است. کلیدهای حیاتی (کاربران/تنظیمات/نودها)
   همیشه بدون تاخیر pass-through می‌شوند. بوت: ساخت خودکار جداول + مهاجرت یک‌باره داده‌های قدیمی از KV. */
function _godD1Boot() {
  if (_godD1ready) return Promise.resolve();
  if (_godD1broken) {
    if (Date.now() - _godD1brokenAt < 300000) return Promise.resolve();
    _godD1broken = false;
  }
  if (_godD1bootP) return _godD1bootP;
  _godD1bootP = (async function () {
    try {
      const d1 = _godD1;
      await d1.batch([
        d1.prepare('CREATE TABLE IF NOT EXISTS usage (uuid TEXT PRIMARY KEY, up INTEGER NOT NULL DEFAULT 0, down INTEGER NOT NULL DEFAULT 0, f INTEGER NOT NULL DEFAULT 0)'),
        d1.prepare('CREATE TABLE IF NOT EXISTS state (k TEXT PRIMARY KEY, v TEXT NOT NULL)')
      ]);
      const kv = _godD1kv;
      const stmts = [];
      try {
        const pu = await kv.get('panel_users');
        const j = pu ? JSON.parse(pu) : null;
        const users = ((j && j.users) || []).map(function (u) { return u && u.uuid; }).filter(Boolean);
        for (const uuid of users) {
          try {
            const s5 = await kv.get('usage_' + uuid);
            if (s5) {
              const o5 = JSON.parse(s5);
              if (o5 && typeof o5 === 'object') stmts.push(d1.prepare('INSERT OR IGNORE INTO usage (uuid, up, down, f) VALUES (?1, ?2, ?3, ?4)').bind(uuid, Math.max(0, Math.floor(Number(o5.up) || 0)), Math.max(0, Math.floor(Number(o5.down) || 0)), Math.floor(Number(o5.f) || 0)));
            }
          } catch (e) {}
        }
      } catch (e) {}
      for (const k of ['god_day', 'panel_stats']) {
        try {
          const s6 = await kv.get(k);
          if (s6) stmts.push(d1.prepare('INSERT OR IGNORE INTO state (k, v) VALUES (?1, ?2)').bind(k, s6));
        } catch (e) {}
      }
      if (stmts.length) {
        await d1.batch(stmts);
        try { _godD1QTick(); _godD1q.rowsWritten += stmts.length; } catch (e) {}
      }
      try {
        const qr = await d1.prepare('SELECT v FROM state WHERE k = ?1').bind('panel_d1stats').first();
        const qo = qr ? JSON.parse(qr.v) : null;
        const qt = new Date().toISOString().slice(0, 10);
        if (qo && typeof qo === 'object') {
          if (qo.d === qt) {
            _godD1q.d = qt;
            _godD1q.rowsRead = qo.rowsRead || 0;
            _godD1q.rowsWritten = qo.rowsWritten || 0;
            _godD1q.hist = Array.isArray(qo.hist) ? qo.hist : [];
          } else {
            _godD1q.hist = Array.isArray(qo.hist) ? qo.hist : [];
            _godD1q.hist.push({ d: qo.d, rowsRead: qo.rowsRead || 0, rowsWritten: qo.rowsWritten || 0 });
            _godD1q.hist = _godD1q.hist.slice(-7);
            _godD1q.d = qt;
            _godD1q.rowsRead = 0;
            _godD1q.rowsWritten = 0;
          }
        } else _godD1q.d = qt;
        /* fix-13b: baseline دلتای خواندن برای انباشت اتمی */
        try { _godD1q._fr = _godD1q.rowsRead; } catch (e) {}
        _godD1q.saved = Date.now();
      } catch (e) {}
      _godD1ready = true;
    } catch (e) {
      _godD1broken = true;
      _godD1brokenAt = Date.now();
    }
  })();
  return _godD1bootP;
}
function _godD1Flush() {
  if (_godD1flushing) return _godD1flushing;
  const job = (async function () {
    try {
      /* fix-13b: flush بعد از boot — جلوگیری از تداخل batch هم‌زمان روی D1 واقعی */
      try { await _godD1Boot(); } catch (e) {}
      _godD1lastFlush = Date.now();
      const keys = Object.keys(_godD1pend);
      if (!keys.length) return;
      const stmts = [];
      const done = [];
      for (const key of keys) {
        const val = _godD1pend[key];
        if (key.indexOf('usage_') === 0) {
          let o = null;
          try { o = JSON.parse(val); } catch (e) {}
          if (!(o && typeof o === 'object')) { done.push(key); continue; }
          const up = Math.max(0, Math.floor(Number(o.up) || 0));
          const down = Math.max(0, Math.floor(Number(o.down) || 0));
          const f = Math.floor(Number(o.f) || 0);
          const base = _godD1flushed[key];
          const du = base ? up - base.up : up;
          const dd = base ? down - base.down : down;
          if (base) {
            /* fix-12b: شمارنده یک‌طرفه است — regresion (مقدار کمتر از پایه) هرگز مشروع نیست (تنها ریست = حذف ردیف) */
            const eu = Math.max(up, base.up), ed = Math.max(down, base.down);
            const adu = eu - base.up, add = ed - base.down;
            if (adu || add) {
              stmts.push(_godD1.prepare('INSERT INTO usage (uuid, up, down, f) VALUES (?1, ?2, ?3, ?4) ON CONFLICT(uuid) DO UPDATE SET up = up + ?5, down = down + ?6, f = ?7').bind(key.slice(6), adu, add, f, adu, add, f));
            }
          } else {
            stmts.push(_godD1.prepare('INSERT INTO usage (uuid, up, down, f) VALUES (?1, ?2, ?3, ?4) ON CONFLICT(uuid) DO UPDATE SET up = ?2, down = ?3, f = ?4').bind(key.slice(6), up, down, f));
          }
          _godD1flushed[key] = { up: up, down: down };
        } else {
          stmts.push(_godD1.prepare('INSERT INTO state (k, v) VALUES (?1, ?2) ON CONFLICT(k) DO UPDATE SET v = ?2').bind(key, val));
        }
        done.push(key);
      }
      try {
        _godD1QTick();
        /* fix-13b: انباشت اتمی در D1 — هر flush فقط دلتای خودش را جمع می‌کند (صحیح در همهٔ آیزولیت‌ها) */
        const dr = Math.max(0, _godD1q.rowsRead - (_godD1q._fr || 0));
        const dw = stmts.length;
        if (dr > 0 || dw > 0 || !_godD1q._fp) {
          _godD1q._fr = _godD1q.rowsRead;
          _godD1q._fp = 1;
          stmts.push(_godD1.prepare("INSERT INTO state (k, v) VALUES ('panel_d1stats', json_object('v',1,'d',?1,'rowsRead',?2,'rowsWritten',?3,'hist','[]')) ON CONFLICT(k) DO UPDATE SET v = CASE WHEN json_extract(state.v,'$.d') = ?1 THEN json_set(state.v,'$.rowsRead',CAST(json_extract(state.v,'$.rowsRead') AS INTEGER) + ?2,'$.rowsWritten',CAST(json_extract(state.v,'$.rowsWritten') AS INTEGER) + ?3) ELSE json_object('v',1,'d',?1,'rowsRead',?2,'rowsWritten',?3,'hist',json_insert(COALESCE(json_extract(state.v,'$.hist'),json_array()),'$[#]',json_object('d',json_extract(state.v,'$.d'),'rowsRead',json_extract(state.v,'$.rowsRead'),'rowsWritten',json_extract(state.v,'$.rowsWritten')))) END").bind(_godD1q.d || new Date().toISOString().slice(0, 10), dr, dw));
        }
        _godD1q.rowsWritten += dw;
      } catch (e) {}
      if (stmts.length) {
        try { await _godD1.batch(stmts); } catch (e) { return; }
      }
      for (const key of done) {
        _godD1cache[key] = _godD1pend[key];
        _godD1cacheAt[key] = Date.now();
        delete _godD1pend[key];
      }
    } catch (e) {}
  })();
  _godD1flushing = job;
  job.then(function () { if (_godD1flushing === job) _godD1flushing = null; }, function () { if (_godD1flushing === job) _godD1flushing = null; });
  return job;
}
function _godKvWrap(kv, d1, cfg) {
  if (!kv) return kv;
  if (kv.__godKvRaw) kv = kv.__godKvRaw;
  const FLUSHMS = (cfg && cfg.flushMs) || 60000;
  const CACHEMS = (cfg && cfg.cacheMs) || 60000;
  const MAXPEND = (cfg && cfg.maxPend) || 40;
  if (d1 && !_godD1broken) {
    try { _godD1q.persistMs = (cfg && cfg.persistMs) || 60000; } catch (e) {}
    if (!_godD1) { _godD1 = d1; _godD1kv = kv; }
    _godD1Boot();
    return new Proxy(kv, {
      get: function (t, p) {
        if (p === '__godKvRaw') return kv;
        if (p === 'get') {
          return function (key, opts) {
            if (_godD1broken || typeof key !== 'string') return t.get(key, opts);
            const isU = key.indexOf('usage_') === 0;
            const isS = key === 'god_day' || key === 'panel_stats';
            if (!isU && !isS) return t.get(key, opts);
            return (async function () {
              try {
                await _godD1Boot();
                if (_godD1broken) return t.get(key, opts);
                let raw = null;
                if (_godD1pend[key] !== undefined) raw = _godD1pend[key];
                else {
                  const now = Date.now();
                  if (_godD1cache[key] !== undefined && now - (_godD1cacheAt[key] || 0) < CACHEMS) raw = _godD1cache[key];
                  else {
                    let v = null;
                    if (isU) {
                      const r = await _godD1.prepare('SELECT up, down, f FROM usage WHERE uuid = ?1').bind(key.slice(6)).first();
                      if (r) v = JSON.stringify({ up: r.up || 0, down: r.down || 0, f: r.f || 0 });
                    } else {
                      const r = await _godD1.prepare('SELECT v FROM state WHERE k = ?1').bind(key).first();
                      if (r) v = r.v;
                    }
                    if (v != null) {
                      _godD1cache[key] = v;
                      _godD1cacheAt[key] = Date.now();
                      if (isU) {
                        try {
                          const o = JSON.parse(v);
                          _godD1flushed[key] = { up: Math.floor(Number(o.up) || 0), down: Math.floor(Number(o.down) || 0) };
                        } catch (e) {}
                      }
                    }
                    raw = v;
                    try { _godD1QTick(); _godD1q.rowsRead++; } catch (e) {}
                  }
                }
                if (raw == null) return null;
                if (opts === 'json') { try { return JSON.parse(raw); } catch (e) { return null; } }
                return raw;
              } catch (e) {
                return t.get(key, opts);
              }
            })();
          };
        }
        if (p === 'put') {
          return function (key, val) {
            if (_godD1broken || typeof key !== 'string') return t.put(key, val);
            const isU = key.indexOf('usage_') === 0;
            const isS = key === 'god_day' || key === 'panel_stats';
            if (!isU && !isS) return t.put(key, val);
            try { _godD1pend[key] = String(val); } catch (e) { return t.put(key, val); }
            const now = Date.now();
            if (Object.keys(_godD1pend).length >= MAXPEND || now - _godD1lastFlush >= FLUSHMS) {
              return _godD1Flush().then(function () { return undefined; });
            }
            return Promise.resolve();
          };
        }
        if (p === 'delete') {
          return function (key) {
            if (_godD1broken || typeof key !== 'string' || key.indexOf('usage_') !== 0) return t.delete(key);
            delete _godD1pend[key];
            delete _godD1cache[key];
            delete _godD1flushed[key];
            return (async function () {
              try {
                await _godD1Boot();
                if (!_godD1broken) {
                  await _godD1.prepare('DELETE FROM usage WHERE uuid = ?1').bind(key.slice(6)).run();
                  try { _godD1QTick(); _godD1q.rowsWritten++; } catch (e) {}
                }
              } catch (e) {}
              return t.delete(key);
            })();
          };
        }
        const v = t[p];
        return typeof v === 'function' ? v.bind(t) : v;
      }
    });
  }
  const HOT = /^(usage_|god_use_|god_day$|panel_stats$)/;
  const TTL = 600000;
  return new Proxy(kv, {
    get: function (t, p) {
      if (p === '__godKvRaw') return kv;
      if (p === 'put') {
        return function (key, val) {
          try {
            if (typeof key === 'string' && HOT.test(key)) {
              const now = Date.now();
              if (now - (_kvHotLast[key] || 0) < TTL) {
                _kvHotPend[key] = val;
                return Promise.resolve();
              }
              _kvHotLast[key] = now;
              delete _kvHotPend[key];
            }
          } catch (e) {}
          return t.put(key, val);
        };
      }
      if (p === 'get') {
        return function (key, opts) {
          try {
            if (typeof key === 'string' && HOT.test(key) && _kvHotPend[key] !== undefined) {
              const v = _kvHotPend[key];
              if (opts === 'json') { try { return Promise.resolve(JSON.parse(v)); } catch (e) { return Promise.resolve(null); } }
              return Promise.resolve(v);
            }
          } catch (e) {}
          return t.get(key, opts);
        };
      }
      const v = t[p];
      return typeof v === 'function' ? v.bind(t) : v;
    }
  });
}
var HELLO_B64 = "FgMBBfsBAAX3AwMeGrdFWVYhRs/kMlewQBwaErmylKd6UyZZFIzkOCl47CASYgPl6QHJKR8GfFsnxxxEiTR0ydk38fnHE7sdHxfV/AAiEwITAxMBwCzAMMArwC/MqcyowCTAKMAjwCcAnwCeAGsAZwEABYz/AQABAAAAABkAFwAAFHNwZWVkLmNsb3VkZmxhcmUuY29tAAsABAMAAQIACgASABAR7AAdABcAHgAYABkBAAEBACMAAAAWAAAAFwAAAA0ANgA0CQUJBgkEBAMFAwYDCAcICAgaCBsIHAgJCAoICwgECAUIBgQBBQEGAQMDAwEDAgQCBQIGAgArAAUEAwQDAwAtAAIBAQAzBOoE6BHsBMAXpV9pGl0ZGJ1sPE+kRYosYJYOumlsJl2TUrZm08pwBV19rKWoE49MnDVl6VS/MI4qW3PlswmdOKB11qGk+zk31VmhIh9sUaOWWlaWwo9pS1lzBhL0AzMLViZCtKIOcJVhMnDIpF3Eib3mZy+b4wqjKz5h8EIYEkAnu30KN2zzHCZZR0cQebPdlGqHK4F9WGOxqS7qOlWEJTzdCx7uQYZieVbGMMp8VB5u9bUY8BWttwwY81EfQAR2yzqwO3/Tw1fGo0ML5U34BDzyyMS0R2FCxZ3AE6MPLD0657C8OIdRM7hgSHq9g2p8wL++hh5B5aLWK5Ef82BohJXw+kv2VhfdinEKkagzICCdw5y/wSUjAQ7HUzDzdalo1gKxaUbBARb2iM5j8LUK3C7emAGgXK7l4pg9xcS+/AsL4qpE8lXKFh+ZOCn7Mq7N0SuwBME7gE41gIsAjEB5tyglKTqlIZtL4WWXaoHmtqjJS2sJqxe9mgq0cGT+d3y4s5LTyMuBxLTLxofC1EnEYDP8dWP8lYJZ/F2Tu1cNkkaElMZD9WXUm1HlC78LNXzg0WvnUEJBwczKiytKpZ2BlxB0KASI+0vKvAnbPCLPt16ykauBVncZJzFqNqr5Eb/+gHbGBUaqRVncIbMXpisN8Wwo7F3lokWiMQjqBQTbZsOsKqUr43TMsZ/iic6yhj9SO5zbVmrgaw6ot1LKATALPJZQoQ/TBWladRZn9gv/Br7zjFz4+JgmsgH+9GgkOGO0gpm728NVxQMLGTVXpgWyOV4FW5/yJl4WuTDf2aFlmJleRR7WCi+Ey5ZiJ2uR2YKU2Ij1xIR6WGL7Vlrk0scBincXW7O2p8Pnxo0ig8wn11dnMAguoTGG8hdGhIkwtZrlqLvvxBnL5RNR2x3obG9XhQDuNpDfJjWCa0Ir50GbqmCAeMClBi4bdlkyxzba08uC0GbNNaZ6a7D45q/qOSLT4wgeUs+QQiEgcBqPIxQrlnXiY2tWIqJlzI9boJI/JxkdEGO3HGS6a1DhVmIzQUs1pzJ8m6CXCEa+EU434cxp+AeVR7PrdZOrqw9OXMvklWinMRPbIk3UNwTTtDEhe7BXSoxSZSkdELdHFwsjYXgGci8WNr0TJmUWCqgOQAGDS31XGyCaSHgFxluHImuQXIhSIVo+dkubI4mAV3+VETOls5d7S06+PFAY0BGXIL2+LEmMQk/OYzu2uYi3I443lTOzVhw+2WdoohRmZkFB1g9ERRXSXJWd651uKjussHRgsQXwlJsQMG2g6yxboZj54rdXAgrfBz/hsiKTV62BxlH7VHn4lhC5sTpY2ImAx2DuPImeULyWoiBtRFO/gR0jRsBFTJHm1Gh30r9a+F/kYYd1N5zzuZ+08nZksalJvC/ZGkmo1SeV8SWX1W/0ip9egYF0kZstAqoiQwQpOkm2MWwC9g8Ay2409kHK/Ac8+1x5gXn0R7SKw6ebyozM/KJ1UbV7xTP/eC75Rs7jspCeCrnMBcrzBYGDnJM3sTznECaIAis02Rb691KbO021izfIpc9cfJce0aHFIBf+TGvdYxXo3+Hrtbm1JXYG0iA8aJ77PMPl8odv/0PCf2PqPHXPmC+RNq2UJPbPBYoYAB0AIDGO1SXDa8c807Ei0zHTvhN8Zute1dqKSHfapfEdpmQSABsABQQAAQAD";
/* تست سلامت واقعی ProxyIP: ClientHello استاندارد (SNI speed.cloudflare.com) → اولین بایت 0x16 یعنی relay زنده است */
async function proxyProbe(pxip) {
  const t0 = Date.now();
  let sock = null;
  let tm = null;
  try {
    sock = await Wa({
      hostname: pxip,
      port: 443
    });
    const w = sock.writable.getWriter();
    const rd = sock.readable.getReader();
    const hb = atob(HELLO_B64);
    const u8 = new Uint8Array(hb.length);
    for (let i = 0; i < hb.length; i++) u8[i] = hb.charCodeAt(i);
    await w.write(u8);
    const res = await Promise.race([
      rd.read().catch(function () { return null; }),
      new Promise(function (rs) {
        tm = setTimeout(function () { rs(null); }, 5000);
      })
    ]);
    try { w.close(); } catch (e) {}
    try { rd.cancel(); } catch (e) {}
    const okv = !!(res && res.value && res.value.length && res.value[0] === 22);
    return { ok: okv, ms: Date.now() - t0 };
  } catch (e) {
    return { ok: false, ms: Date.now() - t0 };
  } finally {
    if (tm) clearTimeout(tm);
    if (sock) {
      try { sock.close(); } catch (e) {}
    }
  }
}
async function nodesPush(env, psetOv) {
  const d = await godNodes(env);
  const res = {};
  if (!d.nodes.length) return res;
  const users = (await kvGet(env, 'panel_users', {
    users: []
  })).users || [];
  const pset = psetOv || (await kvGet(env, 'panel_settings', {}));
  await Promise.all(d.nodes.map(async function (n) {
    const list = users.filter(function (u) {
      return d.assign[u.uuid] === n.id;
    });
    const usage = {};
    await Promise.all(list.map(async function (u) {
      const x = await kvGet(env, _k(59) + u.uuid, null);
      if (x) usage[u.uuid] = x;
    }));
    const r = await nodeCall(n, '/_my/api/node/sync', _k(53), {
      users: list,
      usage: usage,
      proxyips: (pset && pset[_k(39)]) || []
    });
    res[n.id] = r.ok ? {
      ok: true,
      count: list.length
    } : {
      ok: false,
      error: nodeErr(r)
    };
  }));
  return res;
}
// همگام‌سازی کامل مصرف و آمار روزانه از همه نودها
async function nodesPull(env) {
  const d = await godNodes(env);
  const res = {};
  if (!d.nodes.length) return res;
  const saved = await kvGet(env, 'god_node_stats', {});
  const usageAll = {};
  await Promise.all(d.nodes.map(async function (n) {
    const r = await nodeCall(n, '/_my/api/node/stats', 'GET');
    if (r.ok && r.j && r.j.usage && r.j.ok !== false) {
      Object.assign(usageAll, r.j.usage);
      saved[n.id] = {
        at: Date.now(),
        requests: r.j.requests || 0,
        history: r.j.history || [],
        bytes: r.j.bytes || {},
        live: r.j.live || {},
        kvstats: r.j.kvstats || null,
        d1stats: r.j.d1stats || null
      };
      res[n.id] = {
        ok: true
      };
    } else res[n.id] = {
      ok: false,
      error: nodeErr(r)
    };
  }));
  const users = (await kvGet(env, 'panel_users', {
    users: []
  })).users || [];
  await Promise.all(users.map(async function (u) {
    if (!d.assign[u.uuid] || !usageAll[u.uuid]) return;
    const cur = await kvGet(env, _k(59) + u.uuid, null);
    if (JSON.stringify(cur) !== JSON.stringify(usageAll[u.uuid])) await kvSet(env, _k(59) + u.uuid, usageAll[u.uuid]);
  }));
  await kvSet(env, 'god_node_stats', saved);
  return res;
}
// دریافت زنده و سریع وضعیت متصلین و مصرف از نودها (با کش کوتاه ۳ ثانیه‌ای برای سرعت پنل)
let _nodesLiveMem = {
  at: 0,
  data: null,
  inflight: null,
  kvAt: 0
};
async function nodesPullLive(env, ctx) {
  const d = await godNodes(env);
  if (!d.nodes.length) return {};
  const now = Date.now();
  if (_nodesLiveMem.data && now - _nodesLiveMem.at < 3000) return _nodesLiveMem.data;
  if (_nodesLiveMem.inflight) return _nodesLiveMem.inflight;
  _nodesLiveMem.inflight = async function () {
    const out = Object.assign({}, _nodesLiveMem.data || (await kvGet(env, 'god_node_stats', {})));
    const usageAll = {};
    await Promise.all(d.nodes.map(async function (n) {
      const r = await nodeCall(n, '/_my/api/node/stats', 'GET', null, 3500);
      if (r.ok && r.j && r.j.ok !== false) {
        if (r.j.usage) Object.assign(usageAll, r.j.usage);
        out[n.id] = {
          at: Date.now(),
          requests: r.j.requests != null ? r.j.requests : out[n.id] && out[n.id].requests || 0,
          history: r.j.history || out[n.id] && out[n.id].history || [],
          bytes: r.j.bytes || out[n.id] && out[n.id].bytes || {},
          live: r.j.live || {},
          /* fix-13d: وضعیت KV/D1 هم در مسیر خودکار ذخیره شود — وگرنه بلوک نودها «قطع» می‌زند */
          kvstats: r.j.kvstats !== undefined ? r.j.kvstats : out[n.id] && out[n.id].kvstats || null,
          d1stats: r.j.d1stats !== undefined ? r.j.d1stats : out[n.id] && out[n.id].d1stats || null
        };
      }
    }));
    _nodesLiveMem.data = out;
    _nodesLiveMem.at = Date.now();
    _nodesLiveMem.inflight = null;
    if (ctx && ctx.waitUntil && Date.now() - _nodesLiveMem.kvAt > 45000) {
      _nodesLiveMem.kvAt = Date.now();
      ctx.waitUntil(async function () {
        try {
          const users = (await kvGet(env, 'panel_users', {
            users: []
          })).users || [];
          await Promise.all(users.map(async function (u) {
            if (u.holdMs > 0 && usageAll[u.uuid] && (usageAll[u.uuid].up || 0) + (usageAll[u.uuid].down || 0) > (u.holdBase || 0)) {
              try { await holdActivate(env, u.uuid); } catch (e) {}
            }
            if (!d.assign[u.uuid] || !usageAll[u.uuid]) return;
            const cur = await kvGet(env, _k(59) + u.uuid, null);
            if (!cur || cur.up !== usageAll[u.uuid].up || cur.down !== usageAll[u.uuid].down) {
              await kvSet(env, _k(59) + u.uuid, usageAll[u.uuid]);
            }
          }));
          await kvSet(env, 'god_node_stats', out);
        } catch (e) {}
      }());
    }
    return out;
  }();
  try {
    return await _nodesLiveMem.inflight;
  } catch (e) {
    _nodesLiveMem.inflight = null;
    return _nodesLiveMem.data || {};
  }
}
// دریافت زنده مصرف و اتصال یک کاربر هنگام باز شدن لینک اشتراک
const _userLive = {};
async function nodePullUser(env, node, usr) {
  const now = Date.now(),
    c = _userLive[usr.uuid];
  if (c && now - c.at < 3000) return c.rec;
  const r = await nodeCall(node, '/_my/api/node/stats?uuid=' + encodeURIComponent(usr.uuid), 'GET', null, 3500);
  const rec = r.ok && r.j && r.j.live && r.j.live[usr.uuid];
  if (!rec) return c ? c.rec : null;
  if (usr && usr.holdMs > 0 && (rec.conns > 0 || rec.tunnels > 0)) {
    try { await holdActivate(env, usr.uuid); } catch (e) {}
  }
  _userLive[usr.uuid] = {
    at: now,
    rec: rec
  };
  const x = r.j.usage && r.j.usage[usr.uuid];
  if (x) {
    const cur = await kvGet(env, _k(59) + usr.uuid, null);
    if (JSON.stringify(cur) !== JSON.stringify(x)) await kvSet(env, _k(59) + usr.uuid, x);
  }
  return rec;
}
let _coreFetch = null,
  _coreCk = '',
  _coreCkAt = 0,
  _selfReq = 0,
  _selfDay = '';
async function nodeCoreGet(env, ctx, path) {
  try {
    const st = await kvGet(env, 'panel_settings', null);
    if (!st || !st.panelPass || !_coreFetch) return null;
    const base = 'https://node.internal';
    const day = new Date().toISOString().slice(0, 10);
    if (_selfDay !== day) {
      _selfDay = day;
      _selfReq = 0;
    }
    for (let k = 0; k < 2; k++) {
      if (!_coreCk || Date.now() - _coreCkAt > 600000 || k) {
        _selfReq++;
        const lr = await _coreFetch(new Request(base + '/api/login', {
          method: _k(53),
          headers: {
            [_k(54)]: _k(99)
          },
          body: JSON.stringify({
            pass: st.panelPass
          })
        }), env, ctx);
        _coreCk = (lr.headers.get('set-cookie') || '').split(';')[0];
        _coreCkAt = Date.now();
        if (!_coreCk) return null;
      }
      _selfReq++;
      const r = await _coreFetch(new Request(base + path, {
        headers: {
          cookie: _coreCk
        }
      }), env, ctx);
      if (r.status === 401 || r.status === 403) {
        _coreCk = '';
        continue;
      }
      return r.ok ? await r.json() : null;
    }
  } catch (e) {}
  return null;
}
// شمارشگر دقیق ترافیک و اتصالات WebSocket روی نود از طریق Durable Object
let _als = null,
  _meterReady = false;
async function meterInit() {
  if (_meterReady) return;
  _meterReady = true;
  try {
    const m = await import('node:async_hooks');
    _als = new m.AsyncLocalStorage();
  } catch (e) {
    _als = null;
  }
  const Orig = globalThis.WebSocketPair;
  if (typeof Orig !== 'function') return;
  globalThis.WebSocketPair = function () {
    const pair = new Orig();
    try {
      meterAttach(pair[1], _als && _als.getStore ? _als.getStore() : null);
    } catch (e) {}
    return pair;
  };
}
function meterRun(store, fn) {
  return _als ? _als.run(store, fn) : fn();
}
function meterStore(req, env, ctx) {
  let uuid = '',
    early = 0;
  try {
    const h = req.headers.get('sec-websocket-protocol');
    if (h) {
      let b = h.split(_k(133))[0].trim().replace(/-/g, '+').replace(/_/g, _k(140));
      while (b.length % 4) b += '=';
      const bin = atob(b);
      early = bin.length;
      if (bin.length >= 17 && bin.charCodeAt(0) === 0) {
        let x = '';
        for (let i = 1; i <= 16; i++) x += bin.charCodeAt(i).toString(16).padStart(2, _k(21));
        uuid = x.slice(0, 8) + _k(48) + x.slice(8, 12) + _k(48) + x.slice(12, 16) + _k(48) + x.slice(16, 20) + _k(48) + x.slice(20);
      }
    }
  } catch (e) {}
  const rawIp = (req.headers.get(_k(166)) || req.headers.get(_k(167)) || '').slice(0, 45);
  return {
    uuid: uuid,
    early: early,
    ip: oe(rawIp),
    asn: String(req && req.cf && req.cf.asn || ''),
    env: env,
    ctx: ctx
  };
}
function meterSize(d) {
  return d == null ? 0 : d.byteLength != null ? d.byteLength : d.size != null ? d.size : d.length || 0;
}
function meterAttach(server, st) {
  if (!st || !st.env) return;
  const m = {
    uuid: st.uuid || '',
    ip: st.ip || '',
    asn: st.asn || '',
    up: st.early || 0,
    down: 0,
    fu: 0,
    fd: 0,
    id: Math.random().toString(36).slice(2, 10),
    first: true,
    announced: false,
    env: st.env,
    ctx: st.ctx,
    tm: 0
  };
  if (m.uuid) {
    m.announced = true;
    meterFlush(m, false, true);
  }
  const aEL = server.addEventListener.bind(server);
  server.addEventListener = function (t, f, o) {
    if (t === _k(29) && typeof f === 'function') return aEL(t, function (ev) {
      try {
        const d = ev && ev.data;
        m.up += meterSize(d);
        if (m.first) {
          m.first = false;
          if (!m.uuid && d && d.byteLength >= 17) {
            const u8 = d instanceof ArrayBuffer ? new Uint8Array(d) : new Uint8Array(d.buffer, d.byteOffset, d.byteLength);
            if (u8[0] === 0) {
              let x = '';
              for (let i = 1; i <= 16; i++) x += u8[i].toString(16).padStart(2, _k(21));
              m.uuid = x.slice(0, 8) + _k(48) + x.slice(8, 12) + _k(48) + x.slice(12, 16) + _k(48) + x.slice(16, 20) + _k(48) + x.slice(20);
            }
          }
          if (m.uuid && !m.announced) {
            m.announced = true;
            meterFlush(m, false, true);
          }
        }
      } catch (e) {}
      if (m.up + m.down - m.fu - m.fd > 2097152) meterFlush(m, false);
      return f.apply(this, arguments);
    }, o);
    return aEL(t, f, o);
  };
  const snd = server.send.bind(server);
  server.send = function (d) {
    try {
      m.down += meterSize(d);
      if (m.up + m.down - m.fu - m.fd > 2097152) meterFlush(m, false);
    } catch (e) {}
    return snd(d);
  };
  const fin = function () {
    if (m.tm) {
      clearInterval(m.tm);
      m.tm = 0;
    }
    meterFlush(m, true);
  };
  aEL(_k(31), fin);
  aEL(_k(32), fin);
  m.tm = setInterval(function () {
    meterFlush(m, false, true);
  }, 25000);
}
function meterFlush(m, end, touch) {
  const du = m.up - m.fu,
    dd = m.down - m.fd;
  if (!m.uuid || !du && !dd && !end && !touch) return;
  m.fu = m.up;
  m.fd = m.down;
  const p = meterPost(m, du, dd, end).catch(function () {});
  if (m.ctx && m.ctx.waitUntil) m.ctx.waitUntil(p);
}
const _meterSeen = {};
let _known = {
  at: 0,
  set: null
};
async function meterKnown(env, uuid) {
  if (!_known.set || Date.now() - _known.at > 60000) {
    const us = (await kvGet(env, 'panel_users', {
      users: []
    })).users || [];
    _known = {
      at: Date.now(),
      set: new Set(us.map(function (u) {
        return u.uuid;
      }))
    };
  }
  return _known.set.has(uuid);
}
async function meterPost(m, du, dd, end) {
  const env = m.env;
  if (!(await meterKnown(env, m.uuid))) return;
  let pu = 0,
    pd = 0;
  if (!_meterSeen[m.uuid]) {
    _meterSeen[m.uuid] = 1;
    const x = await kvGet(env, _k(59) + m.uuid, null);
    if (x) {
      pu = x.up || 0;
      pd = x.down || 0;
    }
  }
  try {
    const stub = env.LiveCounter.get(env.LiveCounter.idFromName('god-meter'));
    const r = await stub.fetch('https://do/use/add?uuid=' + m.uuid + '&up=' + du + '&down=' + dd + '&c=' + m.id + _k(111) + encodeURIComponent(m.ip || '') + _k(112) + encodeURIComponent(m.asn || '') + '&end=' + (end ? 1 : 0) + '&pu=' + pu + '&pd=' + pd);
    if (r.ok) return;
  } catch (e) {}
  const k = 'god_use_' + m.uuid,
    c = (await kvGet(env, k, null)) || {
      up: 0,
      down: 0,
      pu: pu,
      pd: pd
    };
  c.up += du;
  c.down += dd;
  await kvSet(env, k, c);
}
async function meterAll(env) {
  const out = {};
  try {
    const stub = env.LiveCounter.get(env.LiveCounter.idFromName('god-meter'));
    const r = await stub.fetch('https://do/use/all');
    const j = await r.json();
    if (j && j.ok) Object.assign(out, j.use);
  } catch (e) {}
  const us = (await kvGet(env, 'panel_users', {
    users: []
  })).users || [];
  await Promise.all(us.map(async function (u) {
    if (out[u.uuid]) return;
    const c = await kvGet(env, 'god_use_' + u.uuid, null);
    if (c) out[u.uuid] = {
      up: c.up + (c.pu || 0),
      down: c.down + (c.pd || 0),
      act: 0
    };
  }));
  return out;
}
// ترکیب آمار زنده هسته و شمارشگر نود به تفکیک هر کاربر
async function nodeLiveUsers(env, ctx) {
  const lu = await nodeCoreGet(env, ctx, '/api/users');
  const live = {},
    usage = {};
  const mt = await meterAll(env);
  if (lu && Array.isArray(lu.users)) lu.users.forEach(function (u) {
    live[u.uuid] = {
      up: u.up || 0,
      down: u.down || 0,
      conns: u.conns || 0,
      tunnels: u.tunnels || 0,
      maxConn: u.maxConn || 0
    };
  });
  const pu = (await kvGet(env, 'panel_users', {
    users: []
  })).users || [];
  await Promise.all(pu.map(async function (u) {
    let L = live[u.uuid];
    if (!L) {
      const x = await kvGet(env, _k(59) + u.uuid, null);
      L = live[u.uuid] = {
        up: x ? x.up || 0 : 0,
        down: x ? x.down || 0 : 0,
        conns: 0,
        tunnels: 0,
        maxConn: 0
      };
    }
    const M = mt[u.uuid];
    if (M) {
      L.up = Math.max(L.up, M.up);
      L.down = Math.max(L.down, M.down);
      L.tunnels = Math.max(L.tunnels, M.act);
      if (M.people != null) L.conns = Math.max(L.conns, M.people);
    }
    if (L.tunnels === 0) L.conns = 0;else L.conns = Math.max(L.conns, 1);
    usage[u.uuid] = {
      up: L.up,
      down: L.down,
      f: Date.now()
    };
  }));
  return {
    ok: !!lu || Object.keys(mt).length > 0,
    live: live,
    usage: usage
  };
}
// محاسبه مصرف روزانه هر نود (بازنشانی در ساعت ۰۰:۰۰ UTC)
async function nodeDayBytes(env, live) {
  const today = new Date().toISOString().slice(0, 10);
  const cur = {};
  let total = 0;
  Object.keys(live).forEach(function (k) {
    cur[k] = (live[k].up || 0) + (live[k].down || 0);
    total += cur[k];
  });
  let g = await kvGet(env, 'god_day', null),
    dirty = false;
  if (g && (typeof g.base !== _k(104) || !g.base)) g = null;
  if (!g) {
    g = {
      d: today,
      base: Object.assign({}, cur),
      hist: []
    };
    dirty = true;
  } else if (g.d !== today) {
    let t = 0;
    Object.keys(cur).forEach(function (k) {
      t += Math.max(0, cur[k] - (g.base[k] != null ? g.base[k] : cur[k]));
    });
    g.hist.push({
      d: g.d,
      bytes: t
    });
    g.hist = g.hist.slice(-14);
    g.d = today;
    g.base = Object.assign({}, cur);
    dirty = true;
  }
  let t = 0;
  const per = {};
  Object.keys(cur).forEach(function (k) {
    if (g.base[k] == null) {
      g.base[k] = cur[k];
      dirty = true;
    }
    if (cur[k] < g.base[k]) {
      g.base[k] = cur[k];
      dirty = true;
    }
    per[k] = cur[k] - g.base[k];
    t += per[k];
  });
  if (dirty) await kvSet(env, 'god_day', g);
  return {
    today: t,
    hist: g.hist,
    total: total,
    perUser: per
  };
}
// API محافظت‌شده سمت نود (احراز هویت با NODE_SECRET)
async function handleNodeApi(req, env, url, ctx) {
  try {
    return await handleNodeApi2(req, env, url, ctx);
  } catch (e) {
    return jout({
      ok: false,
      error: 'خطای نود: ' + String(e && e.message || e)
    }, 500);
  }
}
async function handleNodeApi2(req, env, url, ctx) {
  const auth = req.headers.get('authorization') || '';
  if (!secEq(auth, _k(75) + env.NODE_SECRET)) return jout({
    ok: false,
    error: 'unauthorized'
  }, 401);
  const p = url.pathname;
  if (p === '/_my/api/node/ping') return jout({
    ok: true,
    node: true
  });
  if (p === '/_my/api/node/sync' && req.method === _k(53)) {
    const body = await readBody(req);
    const incoming = Array.isArray(body.users) ? body.users : [];
    const inUsage = body.usage && typeof body.usage === _k(104) ? body.usage : {};
    const cur = await kvGet(env, 'panel_users', {
      users: []
    });
    const out = incoming.filter(function (u) {
      return u && typeof u.uuid === _k(30) && u.uuid;
    });
    let g = await kvGet(env, 'god_day', null);
    let gd = false;
    if (g && (typeof g.base !== _k(104) || !g.base)) g = null;
    await Promise.all(out.map(async function (u) {
      const x = inUsage[u.uuid];
      const have = await kvGet(env, _k(59) + u.uuid, null);
      /* fix-13b: نگهداری یک‌طرفه — مقدار بزرگ‌تر (حقیقت پنل/DO) جایگزین می‌شود؛ کوچک‌تر هرگز */
      if (x && (!have || (x.up || 0) > (have.up || 0) || (x.down || 0) > (have.down || 0))) await kvSet(env, _k(59) + u.uuid, x);
      if (g && g.base[u.uuid] == null) {
        g.base[u.uuid] = x ? (x.up || 0) + (x.down || 0) : 0;
        gd = true;
      }
    }));
    if (gd) await kvSet(env, 'god_day', g);
    await kvSet(env, 'panel_users', Object.assign({}, cur, {
      users: out
    }));
    return jout({
      ok: true,
      count: out.length
    });
  }
  if (p === '/_my/api/node/stats') {
    const q = url.searchParams.get('uuid');
    const L = await nodeLiveUsers(env, ctx);
    if (q) {
      const cur = await kvGet(env, 'panel_users', {
        users: []
      });
      if (!(cur.users || []).some(function (u) {
        return u.uuid === q;
      })) return jout({
        ok: true,
        live: {},
        usage: {}
      });
      const o = {
        ok: true,
        live: {},
        usage: {}
      };
      if (L.live[q]) {
        o.live[q] = L.live[q];
        o.usage[q] = L.usage[q];
      } else {
        const x = await kvGet(env, _k(59) + q, null);
        if (x) {
          o.usage[q] = x;
          o.live[q] = {
            up: x.up || 0,
            down: x.down || 0,
            conns: 0,
            tunnels: 0,
            maxConn: 0
          };
        }
      }
      return jout(o);
    }
    const st = await nodeCoreGet(env, ctx, '/api/stats');
    const used = st && st.requests ? st.requests.used || 0 : 0;
    const hist = (st && st.history || []).map(function (h) {
      return {
        d: h.d,
        req: h.req
      };
    });
    const _kvs = await kvGet(env, 'panel_stats', null);
    let _d1s = null;
    try {
      if (env.D1) {
        const r1 = await env.D1.prepare('SELECT COUNT(*) AS n, COALESCE(SUM(up),0) AS tu, COALESCE(SUM(down),0) AS td FROM usage').first();
        const r2 = await env.D1.prepare('SELECT COUNT(*) AS n FROM state').first();
        _d1s = { usageRows: (r1 && r1.n) || 0, totalUp: (r1 && r1.tu) || 0, totalDown: (r1 && r1.td) || 0, stateRows: (r2 && r2.n) || 0 };
      }
    } catch (e) {}
    return jout({
      ok: L.ok,
      usage: L.usage,
      live: L.live,
      requests: used,
      history: hist,
      bytes: await nodeDayBytes(env, L.live),
      kvstats: _kvs || null,
      d1stats: _d1s
    });
  }
  return jout({
    ok: false,
    error: _k(221)
  }, 404);
}
// مسیریاب اصلی امکانات و ابزارهای GOD (/_my/*)
async function handleMyRoute(req, env, ctx, originalFetch) {
  const url = new URL(req.url);
  const path = url.pathname;
  const method = req.method;
  if (path === '/_my/status' && method === 'GET') {
    const st = await getGodState(env);
    return new Response(statusPageHTML(st), {
      headers: {
        [_k(54)]: _k(236)
      }
    });
  }
  if (path === '/_my/banner' && method === 'GET') {
    const st = await getGodState(env);
    return jout({
      maint: st.maint,
      announce: st.announce
    });
  }
  const admin = await isAdmin(req, env, ctx, originalFetch);
  if (path === '/_my/api/frag' && method === _k(53)) {
    if (!admin) return jout({
      error: 'unauthorized'
    }, 401);
    const body = await readBody(req);
    const g = await godProfile(env);
    const act = body.action || _k(90);
    if (act === 'cfg') {
      let txt = String(body.cfg || '').trim();
      if (!txt) txt = PROFILE_DEF;
      let obj;
      try {
        obj = JSON.parse(txt);
      } catch (e) {
        return jout({
          error: 'JSON نامعتبر است'
        }, 400);
      }
      if (!obj || typeof obj !== _k(104) || Array.isArray(obj)) return jout({
        error: 'باید یک شیء JSON باشد'
      }, 400);
      await kvSet(env, _k(239), {
        cfg: JSON.stringify(obj),
        users: g.users
      });
      return jout({
        ok: true,
        cfg: JSON.stringify(obj)
      });
    }
    const us = (await kvGet(env, 'panel_users', {
      users: []
    })).users || [];
    const names = {};
    us.forEach(function (u) {
      if (g.users[String(u.uuid).toLowerCase()]) names[u.name] = true;
    });
    return jout({
      ok: true,
      users: names,
      cfg: g.cfg,
      def: PROFILE_DEF
    });
  }
  if (path === '/_my/api/nodes' && method === _k(53)) {
    if (!admin) return jout({
      error: 'unauthorized'
    }, 401);
    const body = await readBody(req);
    const d = await godNodes(env);
    const act = body.action || _k(90);
    const save = function () {
      return kvSet(env, 'god_nodes', d);
    };
    if (act === 'add') {
      const host = nodeHostClean(body.host);
      const name = (body.name || '').toString().trim().slice(0, 40) || host;
      const secret = (body.secret || '').toString().trim();
      if (d.nodes.length >= 8) return jout({
        error: 'حداکثر ۸ نود'
      }, 400);
      if (!/^[a-z0-9.-]+\.[a-z]{2,}$/.test(host)) return jout({
        error: 'دامنه‌ی نود نامعتبر است'
      }, 400);
      if (secret.length < 16) return jout({
        error: 'رمز نود (NODE_SECRET) حداقل ۱۶ کاراکتر باشد'
      }, 400);
      if (d.nodes.some(function (n) {
        return n.host === host;
      })) return jout({
        error: 'این نود قبلاً اضافه شده'
      }, 400);
      const node = {
        id: randToken(6),
        name: name,
        host: host,
        secret: secret
      };
      const ping = await nodeCall(node, '/_my/api/node/ping', 'GET');
      d.nodes.push(node);
      await save();
      return jout({
        ok: true,
        ping: ping.ok,
        pingError: ping.ok ? '' : nodeErr(ping)
      });
    }
    if (act === 'test') {
      const nid13 = (body.id || '').toString();
      const nd13 = d.nodes.find(function (n) {
        return n.id === nid13;
      });
      if (!nd13) return jout({
        error: 'نود پیدا نشد'
      }, 400);
      const ping13 = await nodeCall(nd13, '/_my/api/node/ping', 'GET');
      return jout({
        ok: true,
        ping: ping13.ok,
        pingError: ping13.ok ? '' : nodeErr(ping13)
      });
    }
    if (act === 'del') {
      d.nodes = d.nodes.filter(function (n) {
        return n.id !== body.id;
      });
      Object.keys(d.assign).forEach(function (k) {
        if (d.assign[k] === body.id) delete d.assign[k];
      });
      await save();
      return jout({
        ok: true
      });
    }
    if (act === 'assign') {
      const uid = (body.uuid || '').toString();
      const nid = (body.node || '').toString();
      if (nid && !d.nodes.some(function (n) {
        return n.id === nid;
      })) return jout({
        error: 'نود پیدا نشد'
      }, 400);
      if (nid) d.assign[uid] = nid;else delete d.assign[uid];
      await save();
      const r = await nodesPush(env);
      return jout({
        ok: true,
        sync: r
      });
    }
    if (act === 'setdomain') {
      const nid = (body.id || '').toString();
      const nd = d.nodes.find(function (n) {
        return n.id === nid;
      });
      if (!nd) return jout({
        error: 'نود پیدا نشد'
      }, 400);
      const dom = (body.domain || '').toString().trim().toLowerCase().replace(/^https?:\/\//i, '').replace(/[\/?#].*$/, '');
      if (dom && !/^[a-z0-9.-]+\.[a-z]{2,}$/.test(dom)) return jout({
        error: 'دامنه نامعتبر است'
      }, 400);
      nd.domain = dom || '';
      await save();
      return jout({
        ok: true,
        domain: nd.domain
      });
    }
    if (act === 'move_all') {
      const nid = (body.node || '').toString();
      if (nid && !d.nodes.some(function (n3) { return n3.id === nid; })) return jout({ error: 'نود پیدا نشد' }, 400);
      const us = (await kvGet(env, 'panel_users', { users: [] })).users || [];
      us.forEach(function (u) { if (nid) d.assign[u.uuid] = nid; else delete d.assign[u.uuid]; });
      await save();
      const r = await nodesPush(env);
      return jout({ ok: true, moved: us.length, sync: r });
    }
    if (act === 'sync') {
      const a = await nodesPush(env);
      const b = await nodesPull(env);
      return jout({
        ok: true,
        push: a,
        pull: b
      });
    }
    if (act === 'ping') {
      const out = {};
      await Promise.all(d.nodes.map(async function (n) {
        const r = await nodeCall(n, '/_my/api/node/ping', 'GET');
        out[n.id] = r.ok ? {
          ok: true
        } : {
          ok: false,
          error: nodeErr(r)
        };
      }));
      return jout({
        ok: true,
        ping: out
      });
    }
    const users = (await kvGet(env, 'panel_users', {
      users: []
    })).users || [];
    const stats = await kvGet(env, 'god_node_stats', {});
    return jout({
      ok: true,
      stats: stats,
      nodes: d.nodes.map(function (n) {
        return {
          id: n.id,
          name: n.name,
          host: n.host,
          domain: n.domain || ''
        };
      }),
      users: users.map(function (u) {
        return {
          uuid: u.uuid,
          name: u.name,
          node: d.assign[u.uuid] || ''
        };
      })
    });
  }
  if (path === '/_my/api/user' && method === _k(53)) {
    if (!admin) return jout({
      error: 'unauthorized'
    }, 401);
    const body = await readBody(req);
    const name = (body.name || '').toString().trim();
    if (!/^[A-Za-z0-9_.-]{3,32}$/.test(name)) return jout({
      error: 'نام کاربری: ۳ تا ۳۲ حرف انگلیسی، عدد یا . _ -'
    }, 400);
    await kvSet(env, 'panel_user', {
      name
    });
    return jout({
      ok: true
    });
  }
  if (path === '/_my/api/kill' && method === _k(53)) {
    if (!admin) return jout({
      error: 'unauthorized'
    }, 401);
    const body = await readBody(req);
    const st = await getGodState(env);
    const users = await kvGet(env, 'panel_users', {
      users: []
    });
    if (body.action === 'on') {
      st.kill = {
        on: true,
        savedEnabled: {},
        at: Date.now()
      };
      let n = 0;
      (users.users || []).forEach(u => {
        st.kill.savedEnabled[u.name] = !!u.enabled;
        if (u.enabled) {
          u.enabled = false;
          n++;
        }
      });
      await kvSet(env, 'panel_users', users);
      await saveGodState(env, st);
      return jout({
        ok: true,
        disabled: n
      });
    } else if (body.action === 'off') {
      const saved = st.kill.savedEnabled || {};
      let n = 0;
      (users.users || []).forEach(u => {
        if (saved[u.name] !== undefined) {
          if (u.enabled !== saved[u.name]) {
            u.enabled = saved[u.name];
            n++;
          }
        }
      });
      await kvSet(env, 'panel_users', users);
      st.kill = {
        on: false,
        savedEnabled: {},
        at: 0
      };
      await saveGodState(env, st);
      return jout({
        ok: true,
        restored: n
      });
    }
    return jout({
      error: 'action نامعتبر'
    }, 400);
  }
  if (path === '/_my/api/maint' && method === _k(53)) {
    if (!admin) return jout({
      error: 'unauthorized'
    }, 401);
    const body = await readBody(req);
    const st = await getGodState(env);
    if (body.action === 'on') {
      st.maint = {
        on: true,
        text: (body.text || '').toString() || 'در حال تعمیر',
        at: Date.now()
      };
    } else if (body.action === 'off') {
      st.maint = {
        on: false,
        text: '',
        at: 0
      };
    } else return jout({
      error: 'action نامعتبر'
    }, 400);
    await saveGodState(env, st);
    return jout({
      ok: true,
      maint: st.maint
    });
  }
  if (path === '/_my/api/announce' && method === _k(53)) {
    if (!admin) return jout({
      error: 'unauthorized'
    }, 401);
    const body = await readBody(req);
    const st = await getGodState(env);
    if (body.action === 'on') {
      st.announce = {
        on: true,
        text: (body.text || '').toString(),
        at: Date.now()
      };
    } else if (body.action === 'off') {
      st.announce = {
        on: false,
        text: '',
        at: 0
      };
    } else return jout({
      error: 'action نامعتبر'
    }, 400);
    await saveGodState(env, st);
    return jout({
      ok: true,
      announce: st.announce
    });
  }
  if (path === '/_my/api/backup' && method === _k(53)) {
    if (!admin) return jout({ error: 'unauthorized' }, 401);
    const payload = await godBackupAll(env);
    let sent = false;
    try {
      const bst = await ce(env);
      if (bst && bst.tgBot && bst.tgBotAdmin) {
        const form = new FormData();
        form.append('chat_id', String(bst.tgBotAdmin));
        form.append('document', new Blob([payload], { type: _k(99) }), 'god-backup-' + Date.now() + '.json');
        const r = await fetch(_k(139) + bst.tgBot + '/sendDocument', { method: _k(53), body: form });
        sent = r.ok;
      }
    } catch (e) { sent = false; }
    return jout({ ok: true, data: payload, message: sent ? 'بکاپ کامل به تلگرام ارسال شد (' + payload.length + ' بایت)' : 'بکاپ کامل ساخته شد (' + payload.length + ' بایت)' });
  }
  if (path === '/_my/api/restore' && method === _k(53)) {
    if (!admin) return jout({ error: 'unauthorized' }, 401);
    const body = await readBody(req);
    const raw = (body.data || '').toString().trim();
    if (!raw) return jout({ error: 'محتوای بکاپ خالی است' }, 400);
    let dump;
    try { dump = JSON.parse(raw); } catch (e) { return jout({ error: 'فایل بکاپ JSON معتبر نیست' }, 400); }
    let kv = dump && dump.kv && typeof dump.kv === _k(104) ? dump.kv : null;
    if (!kv && dump && Array.isArray(dump.users)) kv = { panel_users: { users: dump.users }, god_state: dump.god_state || null };
    if (!kv || !kv.panel_users || !Array.isArray(kv.panel_users.users)) return jout({ error: 'ساختار بکاپ معتبر نیست (panel_users یافت نشد)' }, 400);
    if (!env.KV) return jout({ error: 'این عملیات نیازمند اتصال KV است' }, 400);
    const keys = ["panel_users", "panel_settings", "panel_user", "god_nodes", "god_node_stats", "god_day", _k(239), "god_state"];
    let n2 = 0;
    for (const k of keys) {
      if (kv[k] === undefined || kv[k] === null) continue;
      await kvSet(env, k, kv[k]);
      n2++;
    }
    if (kv.usages && typeof kv.usages === _k(104)) {
      for (const k2 of Object.keys(kv.usages)) {
        if (k2.indexOf(_k(59)) !== 0 || kv.usages[k2] === undefined || kv.usages[k2] === null) continue;
        await kvSet(env, k2, kv.usages[k2]);
        n2++;
      }
    }
    et = null; Rt = 0; yt = null; ge = 0;
    try { Ct.clear(); } catch (e) {}
    try { _nodesLiveMem.at = 0; _nodesLiveMem.data = null; _nodesLiveMem.kvAt = 0; _nodesLiveMem.inflight = null; } catch (e) {}
    let sync = null;
    try { sync = await nodesPush(env); } catch (e) {}
    return jout({ ok: true, restored: n2, sync: sync, message: 'بازیابی کامل شد — ' + v(n2) + ' کلید بازگردانده شد' });
  }
  if (path === '/_my/api/diag' && method === _k(53)) {
    if (!admin) return jout({
      error: 'unauthorized'
    }, 401);
    const body = await readBody(req);
    const sub = (body.sub || '').toString();
    let report = '🩺 تست لینک اشتراک\n';
    report += 'ورودی: ' + sub.slice(0, 80) + '\n\n';
    const m = sub.match(/token=([a-f0-9]+)/i) || sub.match(/^([a-f0-9]{16,})$/i);
    if (!m) {
      report += '❌ توکن اشتراک در ورودی پیدا نشد.';
      return jout({
        report
      });
    }
    const tok = m[1];
    const users = await kvGet(env, 'panel_users', {
      users: []
    });
    const u = (users.users || []).find(x => x.subToken === tok);
    if (!u) {
      report += '❌ کلاینت با این توکن پیدا نشد.';
      return jout({
        report
      });
    }
    report += '✅ کلاینت پیدا شد: ' + u.name + _k(122);
    report += 'وضعیت: ' + (u.enabled ? '🟢 فعال' : '🔴 غیرفعال') + _k(122);
    if (u.expiry) {
      const left = u.expiry - Date.now();
      report += 'انقضا: ' + (left > 0 ? Math.ceil(left / 86400000) + ' روز مانده' : 'منقضی شده') + _k(122);
    } else {
      report += 'انقضا: نامحدود\n';
    }
    if (u.quota) {
      const used = (u.used || 0) / u.quota * 100;
      report += 'مصرف: ' + used.toFixed(1) + '%\n';
    }
    report += '\n✅ همه چیز سالم است.';
    return jout({
      report
    });
  }
  return null;
}
(function () {
  const _origFetch = sn.fetch;
  if (typeof _origFetch !== 'function') return;
  // تنظیمات ثابت برند، کانال تلگرام و راه‌اندازی اولیه پیش‌فرض‌ها
  const CHANNEL_URL = 'https://t.me/godp_panel';
  const CONTACT_DEFAULT = 'pedy_hekmat';
  const CREDIT = 'ساخته شده توسط گاد';
  let _contact = CONTACT_DEFAULT;
  let _godInit = false;
  let _gate = '';
  let _nodeDay = '';
  // بازنویسی هاست و آمار زنده صفحه اشتراک برای کاربران روی نود
  function overlaySub(body, ct, o) {
    try {
      const r = o.rec;
      if (ct.indexOf(_k(61)) !== -1) {
        const j = JSON.parse(body);
        if (j && j.live && j.live[o.name]) {
          j.live[o.name].conns = r.conns;
          j.live[o.name].tunnels = r.tunnels || 0;
          if (r.maxConn) j.live[o.name].maxConn = r.maxConn;
        }
        return JSON.stringify(j);
      }
      if (ct.indexOf(_k(231)) !== -1) {
        const nm = JSON.stringify(o.name).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const rx = new RegExp(_k(35) + nm + '[^{}]*?"conns":)\\d+(,"tunnels":)\\d+(,"up":)\\d+(,"down":)\\d+');
        body = body.replace(rx, function (m, a, b, c, d) {
          return a + r.conns + b + r.tunnels + c + r.up + d + r.down;
        });
        return body;
      }
    } catch (e) {}
    return body;
  }
  function b64scrub(t, xf) {
    if (!xf) return null;
    const bin = atob(t.replace(/\s+/g, ''));
    const txt = new TextDecoder().decode(Uint8Array.from(bin, function (c) {
      return c.charCodeAt(0);
    }));
    if (!/^[a-z0-9+.-]+:\/\//i.test(txt)) return null;
    const ob = new TextEncoder().encode(xf(txt));
    let s = '';
    for (let i = 0; i < ob.length; i++) s += String.fromCharCode(ob[i]);
    return btoa(s);
  }
  function rewriteText(body, xf) {
    const t = body.trim();
    if (xf && t.length >= 16 && /^[A-Za-z0-9+/=\r\n]+$/.test(t)) {
      try {
        const r = b64scrub(t, xf);
        if (r) return r;
      } catch (e) {}
    }
    return xf ? xf(body) : body;
  }
  // جایگزینی اختیاری کانال عضویت اجباری ربات در صورت تنظیم متغیر محیطی GATE_CHANNEL
  const _realFetch = globalThis.fetch;
  globalThis.fetch = function (input, init) {
    try {
      const u = typeof input === _k(30) ? input : input && input.url || String(input);
      if (u.indexOf('api.telegram.org/') !== -1 && /\/getChatMember/.test(u)) {
        const raw = init && typeof init.body === _k(30) ? init.body : '';
        if (raw.indexOf('pedy_hekmat') !== -1) {
          if (_gate) {
            const o = JSON.parse(raw);
            o.chat_id = /^-?\d+$/.test(_gate) ? Number(_gate) : _gate;
            init = Object.assign({}, init, {
              body: JSON.stringify(o)
            });
          } else {
            return Promise.resolve(new Response(JSON.stringify({
              ok: true,
              result: {
                status: 'member',
                user: {
                  id: 0,
                  is_bot: false,
                  first_name: _k(48)
                }
              }
            }), {
              headers: {
                [_k(54)]: _k(99)
              }
            }));
          }
        }
      }
    } catch (e) {}
    return _realFetch.call(globalThis, input, init);
  };
  // مقداردهی اولیه تنظیمات و کاربر پیش‌فرض در اولین اجرا
  async function godEnsureDefaults(env) {
    const NODE = !!(env && env.NODE_SECRET);
    const hex = function (n) {
      return Array.from(crypto.getRandomValues(new Uint8Array(n))).map(function (x) {
        return x.toString(16).padStart(2, _k(21));
      }).join('');
    };
    if (_godInit) return;
    try {
      if (await env.KV.get('god_init')) {
        _godInit = true;
        return;
      }
      let st = await kvGet(env, 'panel_settings', null);
      if (!st) {
        const rnd = Array.from(crypto.getRandomValues(new Uint8Array(12))).map(function (x) {
          return x.toString(16).padStart(2, _k(21));
        }).join('');
        st = {
          v: 2,
          panelPass: NODE ? hex(16) : 'god',
          subToken: rnd,
          [_k(39)]: JSON.parse("[\"proxyip.nl.cmliussss.net\",\"178.62.206.22\",\"46.30.41.73\",\"185.130.224.105\",\"proxyip.cmliussss.net\",\"proxyip.sg.cmliussss.net\"]"),
          addresses: [],
          tlsPorts: [443, 2053, 2083, 2087, 2096, 8443, 2054, 2084],
          plainPorts: [80, 8080, 8880, 2052, 2082, 2086, 2095, 8081],
          telegram: CHANNEL_URL,
          pxSeed2: 0,
          tgBot: '',
          tgBotSecret: '',
          tgBotHookToken: '',
          tgBotUser: null,
          tgBotUrl: '',
          tgBotAdmin: 0,
          updatedAt: Date.now()
        };
        await kvSet(env, 'panel_settings', st);
      }
      await kvSet(env, 'panel_user', {
        name: NODE ? hex(8) : 'god'
      });
      await env.KV.put('god_init', _k(223));
      _godInit = true;
    } catch (e) {}
  }
  // صفحه لندینگ اصلی (/) و مسیریاب ورودی کل درخواست‌ها
  function rewriteHtml(body) {
    if (_contact && _contact !== CONTACT_DEFAULT) {
      body = body.split('https://t.me/' + CONTACT_DEFAULT).join('https://t.me/' + _contact).split(_k(194) + CONTACT_DEFAULT).join(_k(194) + _contact);
    }
    return body;
  }
  function godHomeHTML() {
    const logo = 'data:image/webp;base64,' + GOD_AVATAR;
    return "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><meta name=\"theme-color\" content=\"#090314\"><title>GOD</title><style>*{box-sizing:border-box;margin:0;padding:0}html,body{height:100%}body{min-height:100vh;display:flex;align-items:center;justify-content:center;overflow:hidden;background:radial-gradient(650px circle at 50% 38%,rgba(139,92,246,.26),transparent 62%),radial-gradient(900px circle at 18% 12%,rgba(88,28,135,.34),transparent 58%),radial-gradient(820px circle at 84% 88%,rgba(126,34,206,.25),transparent 58%),radial-gradient(420px circle at 50% 52%,rgba(212,175,55,.09),transparent 65%),#070210;font-family:system-ui,-apple-system,\"Segoe UI\",Roboto,sans-serif;color:#f8f3ff;padding:24px;position:relative}body::before{content:\"\";position:fixed;inset:0;pointer-events:none;background-image:radial-gradient(rgba(255,255,255,.055) 1px,transparent 1px);background-size:32px 32px;mask-image:radial-gradient(circle at 50% 50%,#000 15%,transparent 75%);-webkit-mask-image:radial-gradient(circle at 50% 50%,#000 15%,transparent 75%)}.wrap{position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:26px;padding:48px 56px;border-radius:32px;background:linear-gradient(165deg,rgba(36,14,68,.55),rgba(13,5,28,.72));border:1px solid rgba(192,132,252,.2);box-shadow:0 30px 90px rgba(0,0,0,.72),0 0 80px rgba(126,34,206,.18),inset 0 1px 0 rgba(255,255,255,.08);backdrop-filter:blur(20px);-webkit-backdrop-filter:blur(20px);animation:fadeUp .8s cubic-bezier(.16,1,.3,1) both}.emblem{position:relative;width:156px;height:156px;border-radius:50%;padding:4px;background:conic-gradient(from 180deg,#8a6d1c,#f6dc82,#d4af37,#fff4c2,#9e7a18,#d4af37,#8a6d1c);box-shadow:0 0 42px rgba(212,175,55,.28),0 0 75px rgba(147,51,234,.32),0 16px 36px rgba(0,0,0,.65)}.emblem::after{content:\"\";position:absolute;inset:-10px;border-radius:50%;border:1px solid rgba(212,175,55,.22);pointer-events:none;animation:pulse 4s ease-in-out infinite}.emblem img{width:100%;height:100%;display:block;border-radius:50%;object-fit:cover;background:#05020a}.title{font-size:clamp(2.4rem,6vw,3.3rem);font-weight:900;letter-spacing:.32em;padding-left:.32em;text-transform:uppercase;background:linear-gradient(135deg,#fff8db 0%,#f7df86 30%,#d4af37 62%,#9a7416 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 4px 22px rgba(212,175,55,.32))}.line{width:68px;height:2px;border-radius:2px;background:linear-gradient(90deg,transparent,#d4af37,#fff3b8,#d4af37,transparent);opacity:.85}@keyframes fadeUp{from{opacity:0;transform:translateY(14px) scale(.97)}to{opacity:1;transform:translateY(0) scale(1)}}@keyframes pulse{0%,100%{transform:scale(1);opacity:.45}50%{transform:scale(1.045);opacity:.85}}@media(max-width:480px){.wrap{padding:38px 34px;border-radius:26px}.emblem{width:132px;height:132px}}</style></head><body><main class=\"wrap\"><div class=\"emblem\"><img id=\"gl\" src=\"" + logo + '" alt="GOD"></div>' + '<h1 class="title">GOD</h1>' + '<div class="line"></div>' + '</main><script>try{var l=document.createElement("link");l.rel="icon";l.href=document.getElementById("gl").src;document.head.appendChild(l);}catch(e){}</script></body></html>';
  }
  sn.fetch = async function (req, env, ctx) {
    // حالت نود: زمانی که متغیر NODE_SECRET روی ورکر تنظیم شده باشد
    if (env && env.NODE_SECRET) {
      const nu = new URL(req.url);
      _coreFetch = _origFetch.bind(sn);
      env.KV = _godKvWrap(env.KV, env.D1, env._godD1Cfg);
      await godEnsureDefaults(env);
      if (nu.pathname.indexOf('/_my/api/node/') === 0) return handleNodeApi(req, env, nu, ctx);
      const day = new Date().toISOString().slice(0, 10);
      if (_nodeDay !== day) {
        _nodeDay = day;
        ctx.waitUntil(nodeLiveUsers(env, ctx).then(function (L) {
          return L.ok ? nodeDayBytes(env, L.live) : null;
        }).catch(function () {}));
      }
      if ((req.headers.get('Upgrade') || '').toLowerCase() === 'websocket') {
        await meterInit();
        const self = this;
        return meterRun(meterStore(req, env, ctx), function () {
          return _origFetch.call(self, req, env, ctx);
        });
      }
      return new Response('Not Found', {
        status: 404,
        headers: {
          [_k(54)]: _k(80)
        }
      });
    }
    env.KV = _godKvWrap(env.KV, env.D1, env._godD1Cfg);
    _gate = env && env.GATE_CHANNEL ? String(env.GATE_CHANNEL).trim() : '';
    if (env && env.SUPPORT_ID) _contact = String(env.SUPPORT_ID).replace(/^@/, '').trim() || CONTACT_DEFAULT;
    try {
      const url = new URL(req.url);
      const p = url.pathname;
      const isWs = (req.headers.get('Upgrade') || '').toLowerCase() === 'websocket';
      await godEnsureDefaults(env);
      if (!isWs && p === _k(140) && (req.method === 'GET' || req.method === 'HEAD')) {
        if (env && env.KV) ctx.waitUntil(env.KV.get('panel_users').then(function (v) {
          return v ? null : _origFetch.call(sn, new Request(new URL(_k(140), url.origin)), env, ctx);
        }).catch(function () {}));
        return new Response(req.method === 'HEAD' ? null : godHomeHTML(), {
          status: 200,
          headers: {
            [_k(54)]: _k(236),
            [_k(235)]: 'no-store'
          }
        });
      }
      if (!isWs && (p === '/mira' || p === '/mira/')) {
        req = new Request(new URL(_k(140) + url.search, url.origin), req);
      }
      if (p === '/api/login' && req.method === _k(53)) {
        let b = {};
        try {
          b = await req.clone().json();
        } catch (e) {}
        const u = await kvGet(env, 'panel_user', {
          name: 'god'
        });
        /* fix-13j: اگر user فرستاده نشده/خالی است، فقط چک رمز داخلی کافی است — چک user فقط برای user پرشدهٔ متفاوت */
        const _u13 = b && b.user !== undefined ? String(b.user).trim() : '';
        if (_u13 !== '' && _u13 !== String(u.name || '').trim()) return jout({
          error: 'نام کاربری یا رمز عبور اشتباه است'
        }, 401);
      }
      if (p === '/_my/status' || p === '/_my/banner' || p === '/_my/tgbot' || p.indexOf('/_my/api/') === 0 || p.indexOf('/_my/view/') === 0) {
        const myRes = await handleMyRoute(req, env, ctx, _origFetch.bind(sn));
        if (myRes) return myRes;
      }
    } catch (e) {}
    let xf = null,
      newNode = '',
      newName = '',
      mutated = false,
      ovr = null,
      profWant = null,
      profName = '';
    try {
      const u2 = new URL(req.url),
        p2 = u2.pathname,
        m2 = req.method;
      if (p2 === '/sub' || p2.indexOf(_k(220)) === 0 || p2 === '/api/userlinks') {
        const d = await godNodes(env);
        if (d.nodes.length) {
          const users = (await kvGet(env, 'panel_users', {
            users: []
          })).users || [];
          let usr = null;
          if (p2 === '/api/userlinks') {
            const nm = u2.searchParams.get('name');
            usr = users.find(function (x) {
              return x.name === nm;
            });
          } else {
            const tk = u2.searchParams.get(_k(217)) || decodeURIComponent(p2.split(_k(140))[2] || '');
            usr = tk ? users.find(function (x) {
              return x.subToken === tk;
            }) : null;
          }
          const nd = usr && d.nodes.find(function (n) {
            return n.id === d.assign[usr.uuid];
          });
          if (nd) {
            if (p2 !== '/api/userlinks') {
              const rec = await nodePullUser(env, nd, usr).catch(function () {
                return null;
              });
              if (rec) ovr = {
                name: usr.name,
                rec: rec
              };
            }
            const froms = [u2.hostname];
            const pu = String(env && env.PUBLIC_URL || '').replace(/^https?:\/\//i, '').replace(/[\/?#].*$/, '').toLowerCase();
            if (pu && froms.indexOf(pu) === -1) froms.push(pu);
            const rx = new RegExp('(?:' + froms.map(function (h) {
              return h.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            }).join('|') + ')(?!\\/sub)', 'gi');
            xf = function (s) {
              return s.replace(rx, nd.domain || nd.host);
            };
          }
        }
      }
      if (p2 === '/sub' || p2.indexOf(_k(220)) === 0 || p2 === '/api/userlinks') {
        const fx = profileXf(await godProfile(env));
        if (fx) {
          const hx = xf;
          xf = hx ? function (s) {
            return fx(hx(s));
          } : fx;
        }
      }
      if (m2 !== 'GET' && m2 !== 'HEAD' && (p2 === '/api/users' || p2.indexOf('/api/users/') === 0)) {
        mutated = true;
        if (m2 === _k(53) && p2 === '/api/users') {
          try {
            const b = await req.clone().json();
            newNode = String(b.node || '');
            newName = String(b.name || '');
          } catch (e) {}
        }
        try {
          const b = await req.clone().json();
          if (typeof b.frag === _k(114)) {
            profWant = b.frag;
            profName = String(b.name || '') || (m2 === _k(79) ? decodeURIComponent(p2.split(_k(140))[3] || '') : '');
            if (m2 === _k(79) && !b.name) profName = decodeURIComponent(p2.split(_k(140))[3] || '');
          }
        } catch (e) {}
      }
    } catch (e) {}
    const res = await _origFetch.call(this, req, env, ctx);
    if (req.method === 'GET' && new URL(req.url).pathname === '/api/users' && res.status === 200) {
      try {
        const d = await godNodes(env);
        if (d.nodes.length) {
          const stats = await nodesPullLive(env, ctx);
          const j = await res.clone().json();
          let tUp = 0,
            tDown = 0;
          (j.users || []).forEach(function (u) {
            const nid = d.assign[u.uuid];
            const lv = nid && stats[nid] && stats[nid].live && stats[nid].live[u.uuid];
            if (lv) {
              u.conns = lv.conns || 0;
              u.tunnels = lv.tunnels || 0;
              if (lv.up != null) {
                u.up = lv.up;
                u.down = lv.down;
                u.total = lv.up + lv.down;
                u.pct = u.quota ? Math.min(100, Math.round(u.total / u.quota * 100)) : 0;
              }
            }
            tUp += u.up || 0;
            tDown += u.down || 0;
          });
          if (j.totals) {
            j.totals.up = tUp;
            j.totals.down = tDown;
          }
          const nh = new Headers(res.headers);
          nh.delete('content-length');
          return new Response(JSON.stringify(j), {
            status: 200,
            headers: nh
          });
        }
      } catch (e) {}
    }
    if (profWant !== null && res.status < 300) {
      try {
        const us = (await kvGet(env, 'panel_users', {
          users: []
        })).users || [];
        const fu = us.find(function (x) {
          return x.name === profName;
        });
        if (fu) {
          const g = await godProfile(env);
          const id = String(fu.uuid).toLowerCase();
          if (profWant) g.users[id] = true;else delete g.users[id];
          await kvSet(env, _k(239), {
            cfg: g.cfg,
            users: g.users
          });
        }
      } catch (e) {}
    }
    if (mutated && res.status < 300) {
      try {
        const d = await godNodes(env);
        if (d.nodes.length) {
          if (newNode && newName && d.nodes.some(function (n) {
            return n.id === newNode;
          })) {
            const usr = ((await kvGet(env, 'panel_users', {
              users: []
            })).users || []).find(function (x) {
              return x.name === newName;
            });
            if (usr) {
              d.assign[usr.uuid] = newNode;
              await kvSet(env, 'god_nodes', d);
            }
          }
          ctx.waitUntil(nodesPush(env).catch(function () {}));
        }
      } catch (e) {}
    }
    try {
      if (res.status === 101 || res.webSocket) return res;
      const ct = (res.headers.get(_k(54)) || '').toLowerCase();
      const textual = ct.indexOf('text/') === 0 || ct.indexOf(_k(61)) !== -1 || ct.indexOf('xml') !== -1 || ct.indexOf('yaml') !== -1;
      if (!textual || ct.indexOf('event-stream') !== -1) return res;
      let body = await res.clone().text();
      body = ct.indexOf(_k(231)) !== -1 ? rewriteHtml(xf ? xf(body) : body) : rewriteText(body, xf);
      if (ovr) body = overlaySub(body, ct, ovr);
      const nh = new Headers();
      res.headers.forEach(function (v, k) {
        if (k !== 'content-length' && k !== 'set-cookie') nh.set(k, v);
      });
      if (typeof res.headers.getSetCookie === 'function') res.headers.getSetCookie().forEach(function (c) {
        nh.append('set-cookie', c);
      });else {
        const sc = res.headers.get('set-cookie');
        if (sc) nh.set('set-cookie', sc);
      }
      if (ct.indexOf(_k(231)) !== -1) nh.set(_k(54), _k(236));
      return new Response(body, {
        status: res.status,
        statusText: res.statusText,
        headers: nh
      });
    } catch (e) {}
    return res;
  };
})();
export { sn as default };
// ==================== شمارنده سراسری متصلین و مصرف (Durable Object) ====================
export class LiveCounter {
  constructor(state, env) {
    this.state = state;
    this.env = env;
    this.tokens = new Map();
  }
  janitor() {
    const now = Date.now();
    for (const [k, v] of this.tokens) {
      if (v.exp <= now) this.tokens.delete(k);
    }
  }
  countPeopleEntries(entries) {
    const v4 = new Set(),
      v6 = new Set(),
      asnV4 = new Map(),
      asnV6 = new Map(),
      plain = new Set();
    for (const e of entries) {
      const ip = e.ip || '';
      const asn = e.asn || '';
      if (ip.indexOf(_k(107)) === 0) {
        v4.add(ip);
        if (asn) {
          let s = asnV4.get(asn);
          if (!s) {
            s = new Set();
            asnV4.set(asn, s);
          }
          s.add(ip);
        }
      } else if (ip.indexOf(_k(108)) === 0) {
        v6.add(ip);
        if (asn) {
          let s = asnV6.get(asn);
          if (!s) {
            s = new Set();
            asnV6.set(asn, s);
          }
          s.add(ip);
        }
      } else if (ip) {
        plain.add(ip);
      }
    }
    let dualOverlap = 0;
    for (const [asn, s4] of asnV4) {
      const s6 = asnV6.get(asn);
      if (s6) dualOverlap += Math.min(s4.size, s6.size);
    }
    const total = v4.size + v6.size - dualOverlap + plain.size;
    return entries.length > 0 ? Math.max(1, total) : 0;
  }
  entriesOf(uuid) {
    const arr = [];
    for (const v of this.tokens.values()) {
      if (v.uuid === uuid) arr.push(v);
    }
    return arr;
  }
  hasIp(uuid, ip) {
    if (!ip) return false;
    for (const v of this.tokens.values()) {
      if (v.uuid === uuid && v.ip === ip) return true;
    }
    return false;
  }
  people(uuid) {
    return this.countPeopleEntries(this.entriesOf(uuid));
  }
  count(uuid) {
    let n = 0;
    for (const v of this.tokens.values()) {
      if (v.uuid === uuid) n++;
    }
    return n;
  }
  async useOp(op, url, uuid, rj) {
    if (!this.useD) {
      this.useD = (await this.state.storage.get('use')) || {};
      this.useAct = new Map();
    }
    const now = Date.now(),
      q = url.searchParams;
    if (op === '/use/add') {
      if (!uuid) return rj({
        ok: false
      }, 400);
      let r = this.useD[uuid];
      if (!r) {
        r = this.useD[uuid] = {
          up: 0,
          down: 0,
          pu: +q.get('pu') || 0,
          pd: +q.get('pd') || 0
        };
      }
      const du = Math.max(0, +q.get('up') || 0);
      const dd = Math.max(0, +q.get('down') || 0);
      r.up += du;
      r.down += dd;
      let a = this.useAct.get(uuid);
      if (!a) {
        a = new Map();
        this.useAct.set(uuid, a);
      }
      const c = q.get('c') || '';
      const ip = (q.get('ip') || '').slice(0, 64);
      const asn = (q.get('asn') || '').slice(0, 24);
      if (q.get('end') === _k(223)) {
        a.delete(c);
      } else if (c) {
        const prev = a.get(c);
        a.set(c, {
          t: now,
          ip: ip || prev && prev.ip || c,
          asn: asn || prev && prev.asn || ''
        });
      }
      if (du > 0 || dd > 0 || q.get('end') === _k(223)) {
        await this.state.storage.put('use', this.useD);
      }
      return rj({
        ok: true
      });
    }
    if (op === '/use/all') {
      const out = {};
      for (const k of Object.keys(this.useD)) {
        const r = this.useD[k];
        const actEntries = [];
        const a = this.useAct.get(k);
        if (a) {
          for (const [c, info] of a) {
            const tVal = typeof info === 'number' ? info : info.t;
            if (now - tVal > 65000) a.delete(c);else actEntries.push(typeof info === 'number' ? {
              ip: c,
              asn: ''
            } : info);
          }
        }
        out[k] = {
          up: r.up + r.pu,
          down: r.down + r.pd,
          act: actEntries.length,
          people: this.countPeopleEntries(actEntries)
        };
      }
      return rj({
        ok: true,
        use: out
      });
    }
    if (op === '/use/reset') {
      if (uuid) {
        delete this.useD[uuid];
        this.useAct.delete(uuid);
      } else {
        this.useD = {};
        this.useAct.clear();
      }
      await this.state.storage.put('use', this.useD);
      return rj({
        ok: true
      });
    }
    return rj({
      ok: false
    }, 404);
  }
  async fetch(req) {
    let url;
    try {
      url = new URL(req.url);
    } catch (e) {
      return new Response('{"error":"bad request"}', {
        status: 400,
        headers: {
          [_k(54)]: _k(99)
        }
      });
    }
    const op = url.pathname;
    const uuid = (url.searchParams.get('uuid') || '').slice(0, 80);
    const ip = (url.searchParams.get('ip') || '').slice(0, 64);
    const asn = (url.searchParams.get('asn') || '').slice(0, 24);
    const rj = function (o, s) {
      return new Response(JSON.stringify(o), {
        status: s || 200,
        headers: {
          [_k(54)]: _k(99)
        }
      });
    };
    if (op === '/acquire') {
      const max = Math.max(1, Math.min(50, +url.searchParams.get('max') || 10));
      const tmax = Math.max(30, Math.min(200, +url.searchParams.get('tmax') || 40));
      this.janitor();
      const curTunnels = this.count(uuid);
      const curPeople = this.people(uuid);
      if (curTunnels >= tmax || ip && !this.hasIp(uuid, ip) && curPeople >= max) {
        return rj({
          ok: false,
          count: curTunnels,
          people: curPeople
        });
      }
      const tok = uuid.slice(0, 8) + _k(17) + Date.now().toString(36) + _k(17) + Math.random().toString(36).slice(2, 10);
      this.tokens.set(tok, {
        uuid: uuid,
        ip: ip || tok,
        asn: asn,
        exp: Date.now() + 65000
      });
      return rj({
        ok: true,
        token: tok,
        count: curTunnels + 1,
        people: this.people(uuid)
      });
    }
    if (op === '/touch') {
      const tok = url.searchParams.get(_k(217)) || '';
      const t = this.tokens.get(tok);
      if (t) {
        t.exp = Date.now() + 65000;
        if (ip) t.ip = ip;
        if (asn) t.asn = asn;
      }
      return rj({
        ok: true,
        live: !!t
      });
    }
    if (op === '/release') {
      this.tokens.delete(url.searchParams.get(_k(217)) || '');
      return rj({
        ok: true
      });
    }
    if (op.indexOf('/use/') === 0) return await this.useOp(op, url, uuid, rj);
    if (op === '/snapshot') {
      this.janitor();
      const c = {},
        byU = new Map();
      for (const v of this.tokens.values()) {
        c[v.uuid] = (c[v.uuid] || 0) + 1;
        let arr = byU.get(v.uuid);
        if (!arr) {
          arr = [];
          byU.set(v.uuid, arr);
        }
        arr.push(v);
      }
      const p = {};
      for (const [u, arr] of byU) p[u] = this.countPeopleEntries(arr);
      return rj({
        c: c,
        p: p
      });
    }
    if (op === '/reset') {
      if (uuid) {
        for (const [k, v] of this.tokens) {
          if (v.uuid === uuid) this.tokens.delete(k);
        }
      } else {
        this.tokens.clear();
      }
      return rj({
        ok: true
      });
    }
    return rj({
      error: _k(221)
    }, 404);
  }
}