# 06. Model lifecycle and serialization

## Choose an artifact for its purpose

With Keras 3, save a complete Keras model in the `.keras` format using `model.save(path)`. Save weights alone with the documented weights format when the application reconstructs the architecture from reviewed source. Use `tf.train.Checkpoint` when the application needs TensorFlow trackable state such as optimizer, step, or iterator state. These formats carry different state and compatibility guarantees.

For inference deployment from Keras 3, use `model.export(path)` to create a TensorFlow SavedModel artifact, then load it through the intended serving API such as `tf.saved_model.load`. Do not assume that `keras.models.load_model` accepts every SavedModel. Keras 2 and older TensorFlow releases have different save and load paths; use their pinned documentation rather than translating a Keras 3 command by guesswork.

## Make custom objects reconstructible

A serialized model does not include the Python source for custom layers, models, losses, or functions. Register custom Keras objects using the API for the pinned version or pass an explicit reviewed `custom_objects` mapping during load. Implement configuration methods for constructor state that is needed to recreate the object. Test a save/load round trip in a fresh process or environment where practical.

Keep model architecture and custom object code versioned with the project. Record framework versions, model source revision, preprocessing contract, input signature, weights provenance, training configuration, and checksums with released artifacts. Reject artifacts whose metadata or expected input/output contract does not match the application.

## Treat loading as a trust boundary

Keras 3 `load_model` defaults `safe_mode` to true to disallow unsafe lambda deserialization in the Keras v3 file format. This option is specific to that format and does not isolate the local Python process or make an unknown artifact trustworthy. Do not disable it merely to load an unreviewed model. Validate source, provenance, size, and expected format before loading; use an appropriately restricted environment for artifacts that are not fully trusted.

Do not use Python pickle as a model interchange format for untrusted files. Do not download a model or custom code in the normal application startup path. Pin artifact revisions, verify hashes or signatures where available, and review any remote code before execution.

## Verify the deployed contract

Test the saved artifact with representative inputs, batch dimensions, dtypes, named outputs, and preprocessing. Compare pre-save and post-load predictions with tolerances appropriate to the format and runtime. For exported endpoints, check the actual input signature and loading path used by serving. A local `.keras` round trip does not establish SavedModel, TensorFlow Serving, LiteRT, or mobile compatibility.

Use the official [Keras serialization guide](https://keras.io/guides/serialization_and_saving/), [Keras load API](https://keras.io/api/models/model_saving_apis/model_saving_and_loading/), and [inference export API](https://keras.io/api/models/model_saving_apis/export/) for the exact Keras generation in the project.
