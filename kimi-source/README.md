# Kimi Electrical Conductivity

Educational adaptation of PhET Acid-Base Solutions.

Original developer:
PhET Interactive Simulations,
University of Colorado Boulder.

Original simulation revision:
cca5e6f179b392db06704be8713d4464ba9d7734

Modifications:
- Single-screen conductivity activity.
- Simplified Arabic interface.
- Hidden particle views and chemical equations.
- Conductivity tester enabled by default.
- Updated Arabic terminology and visual styling.
- Arabic inquiry-based educational activity.

The original scientific model is unchanged.

## Rebuilding

Restore the public dependencies at the revisions
specified in dependencies.json.

The perennial-alias directory uses the perennial
repository.

Restore the Babel revision recorded in
babel-revision.txt and copy the modified Arabic
translation into its acid-base-solutions directory.

Install the required npm dependencies in chipper,
perennial-alias and acid-base-solutions.

Build using:

grunt --brands=adapted-from-phet --locales=ar

License: GNU GPL version 3.
See the original LICENSE file.
