"""
Comparative Performance Analysis of Machine Learning Classifiers:
Support Vector Machine (SVM), Decision Tree, and Random Forest

Dataset: Iris Flower Dataset (Standard Benchmark)
Can be adapted to Titanic or any custom tabular dataset.
"""

import time
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split, cross_val_score, StratifiedKFold
from sklearn.preprocessing import StandardScaler
from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    confusion_matrix,
    classification_report
)
from sklearn.svm import SVC
from sklearn.tree import DecisionTreeClassifier, plot_tree
from sklearn.ensemble import RandomForestClassifier

# ---------------------------------------------------------
# 1. Dataset Loading and Exploration
# ---------------------------------------------------------
print("=" * 70)
print("1. LOADING & EXPLORING DATASET")
print("=" * 70)

iris = load_iris()
X = iris.data
y = iris.target
feature_names = iris.feature_names
target_names = iris.target_names

df = pd.DataFrame(X, columns=feature_names)
df['species'] = [target_names[i] for i in y]

print(f"Dataset Shape: {df.shape[0]} samples, {df.shape[1] - 1} features")
print(f"Target Classes: {list(target_names)}")
print(f"Class Distribution:\n{df['species'].value_counts()}\n")
print(f"Summary Statistics:\n{df.describe().round(2)}\n")

# ---------------------------------------------------------
# 2. Data Preprocessing & Train/Test Split
# ---------------------------------------------------------
print("=" * 70)
print("2. PREPROCESSING & SPLITTING DATA")
print("=" * 70)

# 80/20 train/test split with stratification for balanced representation
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

print(f"Training samples: {X_train.shape[0]}")
print(f"Testing samples : {X_test.shape[0]}")

# Feature Scaling (Crucial for distance/margin-based classifiers like SVM)
scaler = StandardScaler()
X_train_scaled = scaler.fit_transform(X_train)
X_test_scaled = scaler.transform(X_test)

# ---------------------------------------------------------
# 3. Model Definition & Training
# ---------------------------------------------------------
print("=" * 70)
print("3. MODEL TRAINING & EVALUATION")
print("=" * 70)

models = {
    "Support Vector Machine (RBF)": {
        "model": SVC(kernel='rbf', C=1.0, gamma='scale', random_state=42),
        "use_scaled": True
    },
    "Decision Tree": {
        "model": DecisionTreeClassifier(criterion='gini', max_depth=3, random_state=42),
        "use_scaled": False
    },
    "Random Forest": {
        "model": RandomForestClassifier(n_estimators=100, criterion='gini', max_depth=4, random_state=42),
        "use_scaled": False
    }
}

results = []
trained_models = {}
predictions = {}

for name, config in models.items():
    clf = config["model"]
    x_tr = X_train_scaled if config["use_scaled"] else X_train
    x_te = X_test_scaled if config["use_scaled"] else X_test
    
    # Measure Training Time
    start_train = time.perf_counter()
    clf.fit(x_tr, y_train)
    train_time_ms = (time.perf_counter() - start_train) * 1000
    
    # Measure Inference Time
    start_test = time.perf_counter()
    y_pred = clf.predict(x_te)
    test_time_ms = (time.perf_counter() - start_test) * 1000
    
    # 5-Fold Stratified Cross-Validation
    cv = StratifiedKFold(n_splits=5, shuffle=True, random_state=42)
    cv_scores = cross_val_score(clf, x_tr, y_train, cv=cv, scoring='accuracy')
    
    # Compute Metrics
    acc = accuracy_score(y_test, y_pred)
    prec = precision_score(y_test, y_pred, average='weighted')
    rec = recall_score(y_test, y_pred, average='weighted')
    f1 = f1_score(y_test, y_pred, average='weighted')
    
    trained_models[name] = clf
    predictions[name] = y_pred
    
    results.append({
        "Classifier": name,
        "Accuracy": acc,
        "Precision (Weighted)": prec,
        "Recall (Weighted)": rec,
        "F1-Score (Weighted)": f1,
        "5-Fold CV Mean": cv_scores.mean(),
        "5-Fold CV Std": cv_scores.std(),
        "Train Time (ms)": train_time_ms,
        "Inference Time (ms)": test_time_ms
    })
    
    print(f"\n--- {name} ---")
    print(f"Accuracy : {acc * 100:.2f}%")
    print(f"Precision: {prec:.4f} | Recall: {rec:.4f} | F1-Score: {f1:.4f}")
    print(f"5-Fold CV: {cv_scores.mean() * 100:.2f}% (+/- {cv_scores.std() * 100:.2f}%)")
    print(f"Train Time: {train_time_ms:.3f} ms | Inference Time: {test_time_ms:.3f} ms")
    print("\nDetailed Classification Report:")
    print(classification_report(y_test, y_pred, target_names=target_names))

# ---------------------------------------------------------
# 4. Comparative Summary Table
# ---------------------------------------------------------
print("=" * 70)
print("4. COMPARATIVE PERFORMANCE SUMMARY")
print("=" * 70)

summary_df = pd.DataFrame(results)
print(summary_df.to_string(index=False))

# ---------------------------------------------------------
# 5. Visualizations
# ---------------------------------------------------------
print("\nGenerating Visualizations...")

# 5.1 Confusion Matrices
fig, axes = plt.subplots(1, 3, figsize=(16, 4.5))
for idx, (name, y_pred) in enumerate(predictions.items()):
    cm = confusion_matrix(y_test, y_pred)
    sns.heatmap(cm, annot=True, fmt='d', cmap='Blues', ax=axes[idx],
                xticklabels=target_names, yticklabels=target_names)
    axes[idx].set_title(f"{name}\nConfusion Matrix", fontsize=11, fontweight='bold')
    axes[idx].set_xlabel("Predicted Label")
    axes[idx].set_ylabel("True Label")

plt.tight_layout()
plt.savefig("confusion_matrices.png", dpi=300)
plt.close()
print("Saved: confusion_matrices.png")

# 5.2 Performance Metrics Comparison Bar Chart
metrics_df = summary_df.melt(
    id_vars=["Classifier"],
    value_vars=["Accuracy", "Precision (Weighted)", "Recall (Weighted)", "F1-Score (Weighted)"],
    var_name="Metric",
    value_name="Score"
)

plt.figure(figsize=(10, 5.5))
ax = sns.barplot(data=metrics_df, x="Metric", y="Score", hue="Classifier", palette="viridis")
plt.title("Classifier Performance Comparison on Iris Dataset", fontsize=13, fontweight='bold', pad=15)
plt.ylim(0.85, 1.02)
plt.ylabel("Score")
plt.xlabel("Evaluation Metric")
plt.grid(axis='y', linestyle='--', alpha=0.7)
plt.legend(loc='lower right', frameon=True)

for p in ax.patches:
    h = p.get_height()
    if h > 0:
        ax.annotate(f"{h:.3f}", (p.get_x() + p.get_width() / 2., h),
                    ha='center', va='bottom', fontsize=9, xytext=(0, 3),
                    textcoords='offset points')

plt.tight_layout()
plt.savefig("metrics_comparison.png", dpi=300)
plt.close()
print("Saved: metrics_comparison.png")

# 5.3 Feature Importance (Decision Tree vs Random Forest)
dt_clf = trained_models["Decision Tree"]
rf_clf = trained_models["Random Forest"]

feat_df = pd.DataFrame({
    'Feature': feature_names,
    'Decision Tree': dt_clf.feature_importances_,
    'Random Forest': rf_clf.feature_importances_
}).melt(id_vars='Feature', var_name='Model', value_name='Importance')

plt.figure(figsize=(9, 4.5))
sns.barplot(data=feat_df, x='Importance', y='Feature', hue='Model', palette='mako')
plt.title("Feature Importance: Decision Tree vs Random Forest", fontsize=12, fontweight='bold')
plt.xlabel("Gini Importance Score")
plt.tight_layout()
plt.savefig("feature_importance.png", dpi=300)
plt.close()
print("Saved: feature_importance.png")

print("\nAll tasks completed successfully. Visualizations and tables are ready for reporting.")
