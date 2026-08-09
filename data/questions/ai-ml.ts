import { QuestionBank } from "@/lib/types";

export const aiMl: QuestionBank = {
  beginner: [
    {
      id: "ai-b1",
      prompt: "What does 'machine learning' broadly refer to?",
      options: [
        "Manually programming every possible rule for a task",
        "Systems that learn patterns from data rather than being explicitly programmed for every rule",
        "A type of computer hardware",
        "A programming language",
      ],
      correctIndex: 1,
      explanation: "Machine learning builds models that improve at a task by learning patterns from data instead of following hand-coded rules.",
    },
    {
      id: "ai-b2",
      prompt: "What is 'training data' used for?",
      options: [
        "Testing the final product only",
        "Teaching a model to recognize patterns by learning from examples",
        "Storing user passwords",
        "Displaying results to end users",
      ],
      correctIndex: 1,
      explanation: "Training data consists of examples a model learns from, adjusting its internal parameters to capture patterns in it.",
    },
    {
      id: "ai-b3",
      prompt: "What is the difference between supervised and unsupervised learning?",
      options: [
        "Supervised learning uses labeled data; unsupervised learning finds patterns in unlabeled data",
        "Unsupervised learning always requires human supervision during training",
        "They are the same thing",
        "Supervised learning is only used for images",
      ],
      correctIndex: 0,
      explanation: "Supervised learning trains on input-output pairs with known labels, while unsupervised learning looks for structure in data without labels.",
    },
    {
      id: "ai-b4",
      prompt: "What is a neural network loosely inspired by?",
      options: ["Computer circuits", "The structure of biological neurons in the brain", "Traffic networks", "Musical scales"],
      correctIndex: 1,
      explanation: "Artificial neural networks are loosely modeled on how interconnected neurons process and pass along signals in the brain.",
    },
    {
      id: "ai-b5",
      prompt: "What does 'overfitting' mean?",
      options: [
        "A model performs equally well on training and new data",
        "A model learns the training data too closely, including its noise, and performs poorly on new data",
        "A model is too simple to learn anything",
        "A model trains too quickly",
      ],
      correctIndex: 1,
      explanation: "An overfit model memorizes quirks of the training set rather than the underlying pattern, hurting its ability to generalize.",
    },
    {
      id: "ai-b6",
      prompt: "What is a common example of a classification task?",
      options: [
        "Predicting a continuous house price",
        "Sorting emails into 'spam' or 'not spam'",
        "Compressing an image file",
        "Sorting a list of numbers",
      ],
      correctIndex: 1,
      explanation: "Classification assigns inputs to discrete categories — spam detection is a classic binary classification example.",
    },
    {
      id: "ai-b7",
      prompt: "What is a 'feature' in the context of machine learning?",
      options: [
        "A bug in the model",
        "An individual measurable input variable used by the model to make predictions",
        "The final prediction output",
        "A type of neural network layer only",
      ],
      correctIndex: 1,
      explanation: "Features are the input variables (like age, pixel values, or word counts) a model uses to learn patterns and make predictions.",
    },
    {
      id: "ai-b8",
      prompt: "What does AI stand for?",
      options: ["Automated Input", "Artificial Intelligence", "Applied Interface", "Algorithmic Integration"],
      correctIndex: 1,
      explanation: "AI stands for Artificial Intelligence — the broader field concerned with building systems that perform tasks requiring human-like intelligence.",
    },
    {
      id: "ai-b9",
      prompt: "What is a dataset split into 'training' and 'test' sets used for?",
      options: [
        "To make the model train faster",
        "To evaluate how well a model generalizes to data it hasn't seen before",
        "To reduce file size",
        "To label the data automatically",
      ],
      correctIndex: 1,
      explanation: "Holding out a test set lets you measure performance on unseen data, giving a more honest estimate of real-world accuracy than training accuracy alone.",
    },
    {
      id: "ai-b10",
      prompt: "What is 'deep learning'?",
      options: [
        "A subfield of machine learning using neural networks with many layers",
        "A synonym for all of artificial intelligence",
        "A method for cleaning datasets",
        "A type of database",
      ],
      correctIndex: 0,
      explanation: "Deep learning refers to neural networks with multiple ('deep') layers, which can learn increasingly abstract representations of data.",
    },
  ],
  intermediate: [
    {
      id: "ai-i1",
      prompt: "What is gradient descent used for?",
      options: [
        "Cleaning missing values from a dataset",
        "Iteratively adjusting model parameters to minimize a loss function",
        "Splitting data into train/test sets",
        "Visualizing high-dimensional data",
      ],
      correctIndex: 1,
      explanation:
        "Gradient descent updates parameters step by step in the direction that reduces the loss function, guided by the gradient (slope) of that loss.",
    },
    {
      id: "ai-i2",
      prompt: "What is the purpose of a validation set, distinct from the test set?",
      options: [
        "It's used to train the final model",
        "It's used during development to tune hyperparameters and detect overfitting, kept separate from the final test evaluation",
        "It replaces the need for a test set",
        "It's only used for unsupervised learning",
      ],
      correctIndex: 1,
      explanation:
        "The validation set helps tune model choices (like hyperparameters) during development, while the test set is reserved for a final, unbiased performance check.",
    },
    {
      id: "ai-i3",
      prompt: "What does regularization (like L1/L2) primarily help prevent?",
      options: [
        "Underfitting only",
        "Overfitting, by penalizing overly large model weights",
        "Slow training speed",
        "Data leakage",
      ],
      correctIndex: 1,
      explanation:
        "Regularization adds a penalty term based on the magnitude of model weights, discouraging overly complex models that fit noise in the training data.",
    },
    {
      id: "ai-i4",
      prompt: "What is the difference between precision and recall?",
      options: [
        "They measure the same thing",
        "Precision measures how many predicted positives were correct; recall measures how many actual positives were found",
        "Precision only applies to regression tasks",
        "Recall is always higher than precision",
      ],
      correctIndex: 1,
      explanation:
        "Precision = true positives / predicted positives (how trustworthy positive predictions are), while recall = true positives / actual positives (how many real positives were caught).",
    },
    {
      id: "ai-i5",
      prompt: "What is a confusion matrix used for?",
      options: [
        "Encrypting model weights",
        "Summarizing a classification model's predictions against actual labels, broken down by category",
        "Reducing dataset dimensionality",
        "Selecting the learning rate",
      ],
      correctIndex: 1,
      explanation:
        "A confusion matrix tabulates true positives, false positives, true negatives, and false negatives, giving a detailed view of classifier performance beyond a single accuracy number.",
    },
    {
      id: "ai-i6",
      prompt: "What is 'one-hot encoding' typically used for?",
      options: [
        "Compressing images",
        "Converting categorical variables into a numeric format a model can use",
        "Normalizing numeric features to the same scale",
        "Splitting data into batches",
      ],
      correctIndex: 1,
      explanation:
        "One-hot encoding represents each category as a binary vector with a single '1' in the position corresponding to that category, avoiding implying a false numeric ordering.",
    },
    {
      id: "ai-i7",
      prompt: "What is the role of an activation function like ReLU in a neural network?",
      options: [
        "It normalizes the input dataset",
        "It introduces non-linearity, allowing the network to learn complex patterns beyond simple linear relationships",
        "It splits data into training and test sets",
        "It only affects the final output layer",
      ],
      correctIndex: 1,
      explanation:
        "Without a non-linear activation function, stacking layers would collapse into an equivalent single linear transformation — activation functions let networks model non-linear relationships.",
    },
    {
      id: "ai-i8",
      prompt: "What is transfer learning?",
      options: [
        "Moving a trained model between servers",
        "Reusing a model pretrained on one task as a starting point for a related task",
        "Transferring data between databases",
        "Converting a model to run on mobile devices",
      ],
      correctIndex: 1,
      explanation:
        "Transfer learning takes a model already trained on a large dataset and fine-tunes it for a new, often smaller, related task — saving time and data compared to training from scratch.",
    },
    {
      id: "ai-i9",
      prompt: "What is the bias-variance tradeoff?",
      options: [
        "A tradeoff between model training speed and accuracy",
        "The balance between a model being too simple (high bias, underfitting) and too complex (high variance, overfitting)",
        "A tradeoff unique to unsupervised learning",
        "A tradeoff between dataset size and label quality",
      ],
      correctIndex: 1,
      explanation:
        "High-bias models are too simplistic and underfit, while high-variance models are overly sensitive to training data and overfit — good models balance the two.",
    },
    {
      id: "ai-i10",
      prompt: "What does 'batch size' refer to during neural network training?",
      options: [
        "The total size of the dataset",
        "The number of training examples processed before the model's weights are updated once",
        "The number of layers in the network",
        "The number of epochs",
      ],
      correctIndex: 1,
      explanation:
        "Batch size determines how many samples are run through the model before a single gradient update, affecting training speed, memory use, and gradient noise.",
    },
  ],
  advanced: [
    {
      id: "ai-a1",
      prompt: "What key innovation does the Transformer architecture introduce over recurrent networks?",
      options: [
        "It processes sequences strictly one token at a time, like RNNs",
        "Self-attention, allowing the model to weigh relationships between all tokens in a sequence in parallel",
        "It eliminates the need for training data",
        "It only works for image data",
      ],
      correctIndex: 1,
      explanation:
        "Self-attention lets Transformers directly relate every token to every other token in a sequence in parallel, avoiding the sequential bottleneck of RNNs and improving long-range dependency modeling.",
    },
    {
      id: "ai-a2",
      prompt: "What problem does the vanishing gradient issue cause in deep networks?",
      options: [
        "Gradients grow uncontrollably large, destabilizing training",
        "Gradients shrink as they backpropagate through many layers, making earlier layers learn very slowly or not at all",
        "It only affects the output layer",
        "It causes the loss function to become undefined",
      ],
      correctIndex: 1,
      explanation:
        "In deep networks, repeatedly multiplying small gradient values during backpropagation can shrink gradients toward zero in early layers, stalling their learning — a key motivation for architectures like ResNets and LSTMs.",
    },
    {
      id: "ai-a3",
      prompt: "What is the purpose of dropout during neural network training?",
      options: [
        "It permanently removes underperforming neurons from the final model",
        "It randomly disables a fraction of neurons during each training pass as a regularization technique to reduce overfitting",
        "It speeds up inference exclusively",
        "It converts a classification model into a regression model",
      ],
      correctIndex: 1,
      explanation:
        "Dropout randomly zeroes out a subset of activations during each training step, preventing the network from relying too heavily on any single neuron and improving generalization.",
    },
    {
      id: "ai-a4",
      prompt: "What does the term 'attention weights' represent in a Transformer model?",
      options: [
        "The learning rate schedule",
        "A measure of how much each token should focus on (attend to) every other token when building its representation",
        "The number of parameters in the model",
        "The size of the training dataset",
      ],
      correctIndex: 1,
      explanation:
        "Attention weights are computed for each pair of tokens and determine how much influence one token's representation has on another's, letting the model dynamically focus on relevant context.",
    },
    {
      id: "ai-a5",
      prompt: "What is 'catastrophic forgetting' in the context of continual learning?",
      options: [
        "A model failing to converge during initial training",
        "A model losing previously learned knowledge when trained on new data or tasks sequentially",
        "A hardware failure during training",
        "A dataset becoming corrupted",
      ],
      correctIndex: 1,
      explanation:
        "When a neural network is trained sequentially on new tasks, updates to shared weights can overwrite representations useful for earlier tasks, causing performance on those earlier tasks to degrade sharply.",
    },
    {
      id: "ai-a6",
      prompt: "What is the key idea behind batch normalization?",
      options: [
        "It normalizes the final output labels",
        "It normalizes layer inputs across a mini-batch during training, which stabilizes and often speeds up training",
        "It reduces the size of the training dataset",
        "It replaces the need for an activation function",
      ],
      correctIndex: 1,
      explanation:
        "Batch normalization rescales and re-centers activations within each mini-batch, reducing internal covariate shift and generally allowing higher learning rates and faster, more stable convergence.",
    },
    {
      id: "ai-a7",
      prompt: "In reinforcement learning, what does the 'exploration vs. exploitation' tradeoff refer to?",
      options: [
        "Choosing between two different neural network architectures",
        "Balancing trying new actions to discover their value against choosing the currently best-known action to maximize reward",
        "A tradeoff between training time and dataset size",
        "Choosing between supervised and unsupervised learning",
      ],
      correctIndex: 1,
      explanation:
        "An agent must balance exploring unfamiliar actions that might yield better long-term rewards against exploiting the best action it currently knows about — too much of either hurts learning.",
    },
    {
      id: "ai-a8",
      prompt: "What is the main purpose of positional encoding in Transformer models?",
      options: [
        "To compress the input sequence",
        "To inject information about token order, since self-attention itself has no inherent sense of sequence position",
        "To normalize the loss function",
        "To reduce the number of attention heads needed",
      ],
      correctIndex: 1,
      explanation:
        "Because self-attention treats input tokens as an unordered set, positional encodings are added to embeddings to give the model information about each token's position in the sequence.",
    },
    {
      id: "ai-a9",
      prompt: "What does 'model quantization' primarily aim to achieve?",
      options: [
        "Increasing model accuracy above the original floating-point model",
        "Reducing model size and inference cost by representing weights/activations with lower-precision numbers",
        "Adding more layers to a network automatically",
        "Generating synthetic training data",
      ],
      correctIndex: 1,
      explanation:
        "Quantization converts weights and activations from high-precision (e.g., 32-bit float) to lower-precision formats (e.g., 8-bit integers), shrinking model size and speeding up inference, usually with a small accuracy trade-off.",
    },
    {
      id: "ai-a10",
      prompt: "What is a key distinction between a discriminative model and a generative model?",
      options: [
        "A discriminative model learns the joint probability of inputs and outputs; a generative model only learns decision boundaries",
        "A discriminative model learns to distinguish between classes (decision boundary); a generative model learns to model the underlying data distribution and can generate new samples",
        "They are interchangeable terms",
        "Generative models cannot be used for classification tasks",
      ],
      correctIndex: 1,
      explanation:
        "Discriminative models (like standard classifiers) directly learn P(label | input) to separate classes, while generative models learn P(input) or the joint distribution, enabling them to synthesize new, realistic data samples.",
    },
  ],
};

export { aiMl as ai_ml };
