import { Component, OnInit } from '@angular/core';
import { CdkDragEnd } from '@angular/cdk/drag-drop';

export class obj{
  id?:number = 0
  imageUrl:string = ""
  rotate?:number=0
}
@Component({
  selector: 'app-sample',
  templateUrl: './sample.component.html',
  styleUrls: ['./sample.component.css']
})

export class SampleComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  selectedImage = { id: 1, imageUrl: '' };
  imageList = [
    { id: 1, imageUrl: 'assets/images/img1.png' },
    { id: 2, imageUrl: 'assets/images/img2.png' },
    { id: 3, imageUrl: 'assets/images/img3.png' },
  ];
  showImagePanel = false;
  rotationAngle = 0;
  leftPanelImages: any[] = [];
  

  addImageToLeftPanel(image:any) {
    let obj:obj = {
      imageUrl: image.imageUrl
    };
    
    // Add the image to the left panel
    this.leftPanelImages.push(obj);
  }


  rotateLeft(image: any, degrees: number) {
    image.rotate = (image.rotate || 0) + degrees;
  }

  deleteImage(image: any) {
    const copy = [...this.leftPanelImages];
    const index = copy.indexOf(image);
    if (index > -1) {
      copy.splice(index, 1);
      this.leftPanelImages = copy;
    }
  }
  
  rotateRight(image: any, degrees: number) {
    image.rotate = (image.rotate || 0) + degrees;
  }
}
