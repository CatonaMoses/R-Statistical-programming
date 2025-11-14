
 ** Watakila Moses Catona ***
 **  22/07607  **

x <- c(8.0,15.0,16.5,20.0,20.0,27.5,30.0,30.0,35.0,38.0,40.0,45.0,50.0,50.0,55.0,55.0,59.0,65.0)
y <- c(22.8,27.2,23.7,17.1,21.5,18.6,16.1,23.4,13.4,19.5,12.4,13.2,11.4,10.3,14.1,9.7,12.0,6.8)

n <- length(x)

#(i)
SumX <- sum(x)
SumX

#(ii)
SumY <- sum(y)
SumY

#(iii)
SumXY <- sum(x * y)
SumXY
_________________________________
#sums of squares

SumX2 <- sum(x^2)
SumY2 <- sum(y^2)
SumX2
SumY2

#means for OLS intercept
XBar <- mean(x)
XBar
YBar <- mean(y)
YBar
__________________________________

#(iv)
Sxx <- SumX2 - (SumX^2 / n)
Sxx

#(v)
Syy <- SumY2 - (SumY^2 / n)
Syy

#(vi)
Sxy <- SumXY - ((SumX * SumY) / n)
Sxy


#(vii) - OLS estimate for the slope
Beta_1_hat <- Sxy / Sxx
Beta_1_hat

#(viii) - OLS estimate for the intercept
Beta_0_hat <- YBar - (Beta_1_hat * XBar)
Beta_0_hat


#(ix) - The fitting and inference (lm & anova)
model <- lm(y ~ x)
model

anova_table <- anova(model)
print(anova_table)

model_summary <- summary(model)
print(model_summary)

#(x) Extracting t-values for Beta_1_hat and test significance
t_value_beta1 <- model_summary$coefficients["x", "t value"]
t_value_beta1
p_value_beta1 <- model_summary$coefficients["x", "Pr(>|t|)"]
p_value_beta1

#(xi)This is for Extracting F-statistic for testing whether regression is significant
F_statistic <- model_summary$fstatistic[1]
F_statistic
     #the F P-value
F_p_value <- pf(F_statistic, model_summary$fstatistic[2], model_summary$fstatistic[3], lower.tail = FALSE)
F_p_value
















