namespace Banco
{
    partial class Banco
    {
        /// <summary>
        ///  Required designer variable.
        /// </summary>
        private System.ComponentModel.IContainer components = null;

        /// <summary>
        ///  Clean up any resources being used.
        /// </summary>
        /// <param name="disposing">true if managed resources should be disposed; otherwise, false.</param>
        protected override void Dispose(bool disposing)
        {
            if (disposing && (components != null))
            {
                components.Dispose();
            }
            base.Dispose(disposing);
        }

        #region Windows Form Designer generated code

        /// <summary>
        ///  Required method for Designer support - do not modify
        ///  the contents of this method with the code editor.
        /// </summary>
        private void InitializeComponent()
        {
            System.ComponentModel.ComponentResourceManager resources = new System.ComponentModel.ComponentResourceManager(typeof(Banco));
            button1 = new Button();
            label1 = new Label();
            label2 = new Label();
            button2 = new Button();
            button3 = new Button();
            button4 = new Button();
            button5 = new Button();
            SuspendLayout();
            // 
            // button1
            // 
            button1.Font = new Font("Segoe UI Semibold", 25F);
            button1.Location = new Point(558, 739);
            button1.Name = "button1";
            button1.Size = new Size(220, 90);
            button1.TabIndex = 0;
            button1.Text = "Ingresar";
            button1.UseVisualStyleBackColor = true;
            button1.Click += button1_Click;
            // 
            // label1
            // 
            label1.AutoSize = true;
            label1.Font = new Font("Segoe UI", 45F, FontStyle.Bold);
            label1.Location = new Point(653, 80);
            label1.Name = "label1";
            label1.Size = new Size(592, 100);
            label1.TabIndex = 1;
            label1.Text = "Bienvenido a tu";
            label1.Click += label1_Click;
            // 
            // label2
            // 
            label2.AutoSize = true;
            label2.Font = new Font("Segoe UI", 44F, FontStyle.Bold);
            label2.Location = new Point(610, 161);
            label2.Name = "label2";
            label2.Size = new Size(714, 99);
            label2.TabIndex = 2;
            label2.Text = "banco de confianza";
            label2.Click += label2_Click;
            // 
            // button2
            // 
            button2.Font = new Font("Segoe UI Semibold", 25F);
            button2.Location = new Point(1119, 736);
            button2.Name = "button2";
            button2.Size = new Size(200, 90);
            button2.TabIndex = 3;
            button2.Text = "Retirar";
            button2.UseVisualStyleBackColor = true;
            button2.Click += button2_Click;
            // 
            // button3
            // 
            button3.Font = new Font("Segoe UI Semibold", 25F);
            button3.Location = new Point(320, 450);
            button3.Name = "button3";
            button3.Size = new Size(240, 90);
            button3.TabIndex = 4;
            button3.Text = "Préstamo";
            button3.UseVisualStyleBackColor = true;
            button3.Click += button3_Click;
            // 
            // button4
            // 
            button4.Font = new Font("Segoe UI Semibold", 25F);
            button4.Location = new Point(800, 450);
            button4.Name = "button4";
            button4.Size = new Size(320, 90);
            button4.TabIndex = 5;
            button4.Text = "Domiciliacion";
            button4.UseVisualStyleBackColor = true;
            button4.Click += button4_Click;
            // 
            // button5
            // 
            button5.Font = new Font("Segoe UI Semibold", 25F);
            button5.Location = new Point(1300, 450);
            button5.Name = "button5";
            button5.Size = new Size(320, 90);
            button5.TabIndex = 6;
            button5.Text = "Transferencia";
            button5.UseVisualStyleBackColor = true;
            button5.Click += button5_Click;
            // 
            // Banco
            // 
            AutoScaleDimensions = new SizeF(8F, 20F);
            AutoScaleMode = AutoScaleMode.Font;
            ClientSize = new Size(1902, 1033);
            Controls.Add(button5);
            Controls.Add(button4);
            Controls.Add(button3);
            Controls.Add(button2);
            Controls.Add(label2);
            Controls.Add(label1);
            Controls.Add(button1);
            Font = new Font("Segoe UI", 9F);
            Icon = (Icon)resources.GetObject("$this.Icon");
            Name = "Banco";
            Load += Banco_Load;
            ResumeLayout(false);
            PerformLayout();
        }

        #endregion

        private Button button1;
        private Label label1;
        private Label label2;
        private Button button2;
        private Button button3;
        private Button button4;
        private Button button5;
    }
}
