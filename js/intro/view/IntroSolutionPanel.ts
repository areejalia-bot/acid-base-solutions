// Copyright 2014-2024, University of Colorado Boulder

/**
 * IntroSolutionPanel is the panel titled 'Solution' in the 'Intro' screen.
 * It allows the user to select between a set of mutually-exclusive solutions.
 *
 * @author Andrey Zelenkov (Mlearner)
 * @author Chris Malley (PixelZoom, Inc.)
 */

import PhetFont from '../../../../scenery-phet/js/PhetFont.js';
import { AlignBox, AlignGroup, Node, Text, VBox } from '../../../../scenery/js/imports.js';
import AquaRadioButtonGroup, { AquaRadioButtonGroupItem } from '../../../../sun/js/AquaRadioButtonGroup.js';
import Panel, { PanelOptions } from '../../../../sun/js/Panel.js';
import acidBaseSolutions from '../../acidBaseSolutions.js';
import AcidBaseSolutionsStrings from '../../AcidBaseSolutionsStrings.js';
import ABSConstants from '../../common/ABSConstants.js';
import Tandem from '../../../../tandem/js/Tandem.js';
import TReadOnlyProperty from '../../../../axon/js/TReadOnlyProperty.js';
import { combineOptions } from '../../../../phet-core/js/optionize.js';
import { ParticleKey } from '../../common/model/solutions/Particle.js';
import AqueousSolution from '../../common/model/solutions/AqueousSolution.js';
import IntroModel from '../model/IntroModel.js';

export default class IntroSolutionPanel extends Panel {

  public constructor( model: IntroModel, tandem: Tandem ) {

    const options = combineOptions<PanelOptions>( {}, ABSConstants.PANEL_OPTIONS, {
      tandem: tandem,
      fill: '#EAF6F8',
      stroke: '#007F91',
      lineWidth: 1.5,
      cornerRadius: 12,
      xMargin: 22,
      yMargin: 18,
      visiblePropertyOptions: {
        phetioFeatured: true
      }
    } );

    // title
    const titleText = new Text( AcidBaseSolutionsStrings.solutionStringProperty, {
      font: new PhetFont( { size: 22, weight: 'bold' } ),
      fill: '#007F91',
      maxWidth: 180 // determined empirically
    } );

    // To make all radio button labels have the same effective size
    const labelsAlignGroup = new AlignGroup();

    const radioButtonGroupItems: AquaRadioButtonGroupItem<AqueousSolution>[] = [

      // Water (H20)
      {
        value: model.water,
        createNode: ( tandem: Tandem ) => createRadioButtonLabel( AcidBaseSolutionsStrings.waterStringProperty,
          'H<sub>2</sub>O', 'H2O', labelsAlignGroup, tandem ),
        tandemName: 'waterRadioButton'
      },

      // Strong Acid (HA)
      {
        value: model.strongAcid,
        createNode: ( tandem: Tandem ) => createRadioButtonLabel( AcidBaseSolutionsStrings.strongAcidStringProperty,
          'H<i>A</i>', 'HA', labelsAlignGroup, tandem ),
        tandemName: 'strongAcidRadioButton'
      },

      // Weak Acid (HA)
      {
        value: model.weakAcid,
        createNode: ( tandem: Tandem ) => createRadioButtonLabel( AcidBaseSolutionsStrings.weakAcidStringProperty,
          'H<i>A</i>', 'HA', labelsAlignGroup, tandem ),
        tandemName: 'weakAcidRadioButton'
      },

      // Strong Base (M)
      {
        value: model.strongBase,
        createNode: ( tandem: Tandem ) => createRadioButtonLabel( AcidBaseSolutionsStrings.strongBaseStringProperty,
          '<i>M</i>OH', 'MOH', labelsAlignGroup, tandem ),
        tandemName: 'strongBaseRadioButton'
      },

      // Weak Base (B)
      {
        value: model.weakBase,
        createNode: ( tandem: Tandem ) => createRadioButtonLabel( AcidBaseSolutionsStrings.weakBaseStringProperty,
          '<i>B</i>', 'B', labelsAlignGroup, tandem ),
        tandemName: 'weakBaseRadioButton'
      }
    ];

    const radioButtonGroup = new AquaRadioButtonGroup<AqueousSolution>( model.mutableSolutionProperty, radioButtonGroupItems, {
      spacing: 14,
      align: 'left',
      radioButtonOptions: {
        radius: 7
      },
      touchAreaXDilation: 10,
      mouseAreaXDilation: 10,
      tandem: tandem.createTandem( 'radioButtonGroup' ),
      phetioVisiblePropertyInstrumented: false // hide the entire panel if you don't want radio buttons
    } );

    const content = new VBox( {
      spacing: 14,
      align: 'left',
      children: [ titleText, radioButtonGroup ]
    } );

    super( content, options );
  }
}

/**
 * Creates a label for a radio button.
 */
function createRadioButtonLabel( solutionNameProperty: TReadOnlyProperty<string>, formula: string,
                                 key: ParticleKey, labelsAlignGroup: AlignGroup, tandem: Tandem ): Node {

  const text = new Text( solutionNameProperty, {
    font: new PhetFont( 20 ),
    fill: '#193D45',
    maxWidth: 180
  } );

  return new AlignBox( text, {
    group: labelsAlignGroup,
    xAlign: 'right'
  } );
}

acidBaseSolutions.register( 'IntroSolutionPanel', IntroSolutionPanel );