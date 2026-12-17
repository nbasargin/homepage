import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { ProjectDescription } from './project-description';
import { ListEntryComponent } from '../list-entry/list-entry';
import { GalleryComponent, GalleryImage } from '../gallery/gallery';
import { baseUrl } from '../../environments/environment';

export const sarTensorsDescription: ProjectDescription = {
  title: 'SAR Tensors',
  description: 'Tensor decompositions for SAR data',
  imageUrl: baseUrl + 'assets/projects/sar-tensors/sar-tensors-constrained-td-preview.700x400.png',
  detailsLink: '/sar-tensors',
};

@Component({
  selector: 'hp-projects-sar-tensors',
  imports: [CommonModule, MatCardModule, MatButtonModule, MatIconModule, ListEntryComponent, GalleryComponent],
  template: `
    <div class="grid-narrow pt-l pb-l">
      <div class="center-col">
        <div class="block-title">SAR Tensors</div>
        <p>
          A large part of my PhD focuses on tensor decompositions for SAR data, which features multiple dimensions
          including time, polarization, and frequency. The main motivation is to extract information along several
          dimensions at once, instead of looking at each data dimension individually. We have explored two approaches:
        </p>
        <ul>
          <li>Constrained Tensor Decompositions, a fully algebraic and model-free approach</li>
          <li>Model-based Tensor Decompositions, an approach integrating physical modeling</li>
        </ul>

        <div class="block-subtitle mt-l">Constrained Decompositions</div>
        <p>
          Standard methods like Canonical Polyadic (CP) and Tucker tensor decompositions are commonly used for
          multidimensional data analysis.
        </p>

        <hp-gallery [images]="cpImage"></hp-gallery>

        <p>
          However, when working with SAR data, it is important to incorporate constraints to guarantee physically valid
          and interpretable results (e.g., non-negative backscatter powers). The first publication introduces a flexible
          and extensible framework for joint analysis of multidimensional SAR data using constrained tensor
          decompositions. The proposed method enables precise control over the output shape and applied constraints.
        </p>

        <hp-gallery [images]="constrainedImage"></hp-gallery>

        <p>
          The decomposition is formulated as an optimization problem, and is solved by iterative gradient descent. In
          the forward pass, the method starts with unconstrained factors and applies constraint functions to restrict
          the solution space to physically meaningful values. Then, it computes the reconstructed tensor and the
          distance between the reconstruction and the input data.
        </p>

        <hp-gallery [images]="forwardPassImage"></hp-gallery>

        <p>
          To minimize the distance, gradients with respect to the unconstrained factors are computed in the backward
          pass, and the optimization step is performed to update the factors. The process is repeated until convergence.
        </p>

        <p>
          The proposed framework is applied to polarimetric SAR time series data to analyze changes over agricultural
          areas. The obtained temporal factors describe the changes in the signal in a compact way and correlate with
          certain crop parameters. Furthermore, the method makes it possible to quantify changes in more detail and
          provides an interpretation through the extracted polarimetric factors. More details on constrained
          decompositions can be found in the following paper.
        </p>

        <hp-list-entry
          [title]="'Constrained Tensor Decompositions for SAR Data: Agricultural Polarimetric Time Series Analysis'"
          [descriptionLines]="['Nikita Basargin, Alberto Alonso-González, Irena Hajnsek']"
          [timePlaces]="[{ time: '2023', place: 'IEEE TGRS' }]"
          [paperLink]="'https://ieeexplore.ieee.org/document/10313300'"
        >
        </hp-list-entry>

        <div class="block-subtitle mt-l">Model-based Decompositions</div>

        <p>
          The next development is the integration of physical models into the decomposition. The main advantage is the
          ability to directly estimate geophysical parameters from the data. Here, the physical models connect the
          geophysical parameters like soil moisture to the expected SAR signal. At the same time, tensors provide a
          larger observation space compared to individual covariance matrices, enabling the use of more advanced
          physical models with more parameters. This is especially important for scenarios where the signal is a mixture
          of several scattering mechanisms, for example over agricultural areas, where both the ground and the
          vegetation influence the signal.
        </p>

        <hp-gallery [images]="modelBasedImage"></hp-gallery>

        <p>
          The proposed method jointly analyses polarimetric, temporal, and spatial information, decomposes the signal
          into the surface, dihedral, and volume contributions, and provides estimates for geophysical parameters
          including soil moisture. More details can be found in the following paper.
        </p>

        <hp-list-entry
          [title]="
            'Model-Based Tensor Decompositions for Geophysical Parameter Retrieval From Multidimensional SAR Data'
          "
          [descriptionLines]="['Nikita Basargin, Alberto Alonso-González, Irena Hajnsek']"
          [timePlaces]="[{ time: '2026', place: 'IEEE TGRS' }]"
          [paperLink]="'https://ieeexplore.ieee.org/abstract/document/11493477'"
        >
        </hp-list-entry>
      </div>
    </div>
  `,
  styles: '',
})
export class SarTensorsComponent {
  cpImage: Array<GalleryImage> = [
    {
      imgSrc: baseUrl + 'assets/projects/sar-tensors/sar-tensors-cp-decomp.1500x500.png',
      imgWidth: 1500,
      imgHeight: 500,
      thumbSrc: baseUrl + 'assets/projects/sar-tensors/sar-tensors-cp-decomp.1500x500.png',
      thumbAlt:
        'CP decomposition decomposes a tensor into a sum of components, each reconstructed from factor vectors.',
      thumbClass: 'img-rounded img-h200',
      thumbCropped: false,
    },
  ];

  constrainedImage: Array<GalleryImage> = [
    {
      imgSrc: baseUrl + 'assets/projects/sar-tensors/sar-tensors-constrained-td.1500x500.png',
      imgWidth: 1500,
      imgHeight: 500,
      thumbSrc: baseUrl + 'assets/projects/sar-tensors/sar-tensors-constrained-td.1500x500.png',
      thumbAlt:
        'Constrained decomposition extends the CP decomposition and allows different constraints to be set on the factors.',
      thumbClass: 'img-rounded img-h200',
      thumbCropped: false,
    },
  ];

  forwardPassImage: Array<GalleryImage> = [
    {
      imgSrc: baseUrl + 'assets/projects/sar-tensors/sar-tensors-constrained-td-forward.1500x800.png',
      imgWidth: 1500,
      imgHeight: 800,
      thumbSrc: baseUrl + 'assets/projects/sar-tensors/sar-tensors-constrained-td-forward.1500x800.png',
      thumbAlt: 'Forward pass reconstructs the tensor and computes the distance to the input data.',
      thumbClass: 'img-rounded img-h300',
      thumbCropped: false,
    },
  ];

  modelBasedImage: Array<GalleryImage> = [
    {
      imgSrc: baseUrl + 'assets/projects/sar-tensors/sar-tensors-model-based-td.1500x950.png',
      imgWidth: 1500,
      imgHeight: 950,
      thumbSrc: baseUrl + 'assets/projects/sar-tensors/sar-tensors-model-based-td.1500x950.png',
      thumbAlt:
        'Model-based decomposition represents the signal as a sum of model-based components and provides estimates for geophysical parameters.',
      thumbClass: 'img-rounded img-h400',
      thumbCropped: false,
    },
  ];
}
